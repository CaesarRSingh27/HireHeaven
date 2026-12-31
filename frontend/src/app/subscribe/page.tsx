"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { ArrowUpRight, BriefcaseBusiness, GraduationCap, Layers, Megaphone, MoveUpRight } from "lucide-react";
import useRazorpay from "@/components/scriptLoader";
import { payment_service, useAppData } from "@/context/AppContext";
import { workspaceApi, errorMessage } from "@/lib/workspace";
import type { Job } from "@/type";
import TiltCard from "@/components/tilt-card";
import MotionReveal from "@/components/motion-reveal";

interface Plan {
  id: string;
  name: string;
  price: number;
  days: number;
  role: string;
  features: string[];
}

const planStyles = {
  career: { tone: "ink", icon: MoveUpRight },
  recruiter: { tone: "mist", icon: BriefcaseBusiness },
  featured: { tone: "brass", icon: Megaphone },
  college: { tone: "sea-glass", icon: GraduationCap },
} as const;
export default function SubscriptionPage() {
  return (
    <Suspense fallback={<main className="workspace-page"><p role="status">Loading plans…</p></main>}>
      <SubscriptionPlans />
    </Suspense>
  );
}

function SubscriptionPlans() {
  const searchParams = useSearchParams();
  const { status: checkoutStatus, load: loadCheckout } = useRazorpay();
  const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "";
  const testModeConfigured = razorpayKey.startsWith("rzp_test_");
  const { user, loading, setUser } = useAppData();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const job = selectedJob ?? searchParams.get("job") ?? "";
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    axios
      .get(`${payment_service}/api/payment/plans`)
      .then((result) => setPlans(result.data))
      .catch(() =>
        setError("Plans could not be loaded. Please refresh to try again."),
      );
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
        theme: { color: "#096052" },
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
          <span className="workspace-kicker">Membership</span>
          <h1>
            Find your pace.{" "}
            <br />
            <em className="page-title-highlight">Choose your plan.</em>
          </h1>
          <p>Search and apply for free, or choose tools for career planning, recruiting, and campus placements.</p>
          <Link href="/workspace">Open your workspace →</Link>
        </div>
        <figure className="plans-intro-art layered-artwork">
          <div className="plans-art-panel" aria-hidden="true" />
          <Image src="/mira-career-adviser.webp" alt="" width={316} height={760} />
          <figcaption><strong>Mira</strong><span>Career adviser</span></figcaption>
        </figure>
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
      <div className="flash-deck plan-deck">
        <TiltCard index={0} tone="linen">
          <div className="flash-card-face plan-flash-card">
            <Layers className="flash-card-icon plan-icon" size={24} strokeWidth={1.5} aria-hidden="true" />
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
            <Link className="plan-card-action" href={user ? "/workspace" : "/register"}>Get started <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </TiltCard>
        {plans.map((plan, index) => {
          const { tone, icon: Icon } = planStyles[plan.id as keyof typeof planStyles] ?? planStyles.recruiter;
          return (
            <TiltCard key={plan.id} tone={tone} index={index + 1}>
              <div className="flash-card-face plan-flash-card">
                <Icon className="flash-card-icon plan-icon" size={24} strokeWidth={1.5} aria-hidden="true" />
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
                      onChange={(event) => setSelectedJob(event.target.value)}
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
                  <Link className="plan-card-action" href="/login">Sign in to choose this plan <ArrowUpRight size={17} aria-hidden="true" /></Link>
                ) : (
                  <button
                    className="plan-card-action"
                    type="button"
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
              </div>
            </TiltCard>
          );
        })}
      </div>
      <p className="workspace-plan-status">
        Plans activate after payment verification. Purchases do not renew
        automatically. AI allowances reset on the first day of each calendar
        month and depend on service availability.
      </p>
    </main>
  );
}
