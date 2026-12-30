"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import useRazorpay from "@/components/scriptLoader";
import { payment_service, useAppData } from "@/context/AppContext";
import { workspaceApi, errorMessage } from "@/lib/workspace";
import type { Job } from "@/type";
import MotionCard from "@/components/motion-card";
import MotionReveal from "@/components/motion-reveal";

interface Plan {
  id: string;
  name: string;
  price: number;
  days: number;
  role: string;
  features: string[];
}
export default function SubscriptionPage() {
  const { status: checkoutStatus, load: loadCheckout } = useRazorpay();
  const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "";
  const testModeConfigured = razorpayKey.startsWith("rzp_test_");
  const { user, loading, setUser } = useAppData();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [job, setJob] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    axios
      .get(`${payment_service}/api/payment/plans`)
      .then((result) => setPlans(result.data))
      .catch(() =>
        setError("Plans could not be loaded. Please refresh to try again."),
      );
    setJob(new URLSearchParams(window.location.search).get("job") ?? "");
  }, []);
  useEffect(() => {
    if (user?.role === "recruiter")
      workspaceApi("/recruiter")
        .then((result) =>
          setJobs(result.data.jobs.filter((item: Job) => item.is_active)),
        )
        .catch((error) => setError(errorMessage(error)));
  }, [user?.role]);
  async function purchase(plan: Plan) {
    if (!user) return;
    if (!testModeConfigured) {
      toast.error("Razorpay test mode is not configured for this site.");
      return;
    }
    setBusy(plan.id);
    try {
      const Razorpay = await loadCheckout();
      const headers = { Authorization: `Bearer ${Cookies.get("token")}` };
      const { data } = await axios.post(
        `${payment_service}/api/payment/checkout`,
        { plan: plan.id, job_id: Number(job) },
        { headers },
      );
      const checkout = new Razorpay({
        key: razorpayKey,
        amount: data.order.amount,
        currency: data.order.currency,
        order_id: data.order.id,
        name: "HireHeaven",
        description: `${plan.name} · ${plan.days} days`,
        theme: { color: "#2749e8" },
        modal: { ondismiss: () => setBusy("") },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const result = await axios.post(
              `${payment_service}/api/payment/verify`,
              response,
              { headers },
            );
            setUser(result.data.updatedUser);
            toast.success(
              "Your purchase is active. Open your workspace to use it.",
            );
          } catch (error) {
            toast.error(errorMessage(error));
          } finally {
            setBusy("");
          }
        },
      });
      checkout.on("payment.failed", () => {
        setBusy("");
        toast.error("Payment did not complete. You can try again.");
      });
      checkout.open();
    } catch (error) {
      setBusy("");
      toast.error(errorMessage(error));
    }
  }
  return (
    <main className="workspace-page plans-page">
      <MotionReveal className="workspace-heading">
        <div className="plans-intro-copy">
          <span className="workspace-kicker">Tools for the stretch you’re in</span>
          <h1>
            Find your pace.
            <br />
            <em className="page-title-highlight">Choose your plan.</em>
          </h1>
          <p>Start with the basics. Add a little help when you know what would make the next step easier.</p>
          <Link href="/workspace">Open your workspace →</Link>
        </div>
        <div className="plans-intro-art" aria-hidden="true">
          <Image src="/violettee-anime.webp" alt="" width={480} height={640} priority />
          <div className="plans-intro-note">
            <span>A NOTE FOR YOUR NEXT MOVE</span>
            Pick the support that fits the work in front of you.
          </div>
        </div>
      </MotionReveal>
      {error && <p role="alert">{error}</p>}
      {user && !testModeConfigured && (
        <p className="workspace-plan-status" role="alert">
          Checkout is unavailable because this site is not configured with a
          Razorpay test key.
        </p>
      )}
      {user && testModeConfigured && checkoutStatus === "error" && (
        <div className="workspace-plan-status" role="alert">
          Secure checkout did not load. Check your connection, then try again.
          <button type="button" onClick={() => void loadCheckout().catch(() => {})}>
            Retry checkout loading
          </button>
        </div>
      )}
      <div className="workspace-pricing">
        <MotionCard as="section" className="workspace-card" delay={0}>
          <span className="workspace-kicker">For everyone starting out</span>
          <h2>Free</h2>
          <strong className="workspace-price">₹0</strong>
          <p>
            Job search, applications, saved jobs, in-app alerts, and a public
            portfolio.
          </p>
          <ul>
            <li>Five job comparisons per calendar month</li>
            <li>Three interview questions with feedback per calendar month</li>
            <li>Basic recruiter pipeline and notes</li>
          </ul>
          <Link href={user ? "/workspace" : "/register"}>Get started →</Link>
        </MotionCard>
        {plans.map((plan, index) => (
          <MotionCard as="section" className="workspace-card" key={plan.id} delay={(index + 1) * 90}>
            <span className="workspace-kicker">
              {plan.role === "jobseeker"
                ? "For your next move"
                : plan.id === "college"
                  ? "For placement teams"
                  : "For hiring teams"}
            </span>
            <h2>{plan.name}</h2>
            <strong className="workspace-price">
              ₹{plan.price.toLocaleString("en-IN")}
            </strong>
            <p>{plan.days} days · one-time purchase</p>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            {plan.id === "featured" && user?.role === "recruiter" && (
              <label>
                Job to promote
                <select
                  value={job}
                  onChange={(event) => setJob(event.target.value)}
                  required
                >
                  <option value="">Select an active job</option>
                  {jobs.map((item) => (
                    <option key={item.job_id} value={item.job_id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {!user && !loading ? (
              <Link href="/login">Sign in to choose this plan →</Link>
            ) : (
              <button
                disabled={
                  loading ||
                  !!busy ||
                  checkoutStatus !== "loaded" ||
                  !testModeConfigured ||
                  user?.role !== plan.role ||
                  (plan.id === "featured" && !job)
                }
                onClick={() => void purchase(plan)}
              >
                {busy === plan.id
                  ? "Opening checkout…"
                  : user?.role !== plan.role
                    ? `For ${plan.role === "jobseeker" ? "candidate" : "recruiter"} accounts`
                    : `Choose ${plan.name}`}
              </button>
            )}
          </MotionCard>
        ))}
      </div>
      <p className="workspace-plan-status">
        Plans activate after payment verification. Purchases do not renew
        automatically. AI allowances reset on the first day of each calendar
        month and depend on service availability.
      </p>
    </main>
  );
}
