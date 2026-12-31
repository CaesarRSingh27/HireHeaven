"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  FileText,
  Upload,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Loader2,
  ArrowRight,
  FileCheck,
  Zap,
  ScanSearch,
  Sparkles,
} from "lucide-react";
import axios from "axios";
import { ResumeAnalysisResponse } from "@/type";
import { utils_service } from "@/context/AppContext";
import { errorMessage } from "@/lib/errors";
import MotionReveal from "@/components/motion-reveal";
import FreehandUnderline from "@/components/freehand-underline";
import toast from "react-hot-toast";

const ResumeAnalyzer = () => {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<ResumeAnalysisResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        toast.error("Please upload a PDF file");
        return;
      }
      if (selectedFile.size > 25 * 1024 * 1024) {
        toast.error("File size should be 25 MB or smaller.");
        return;
      }
      setFile(selectedFile);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const analyzeResume = async () => {
    if (!file) {
      toast.error("Please upload a resume");
      return;
    }

    setLoading(true);
    try {
      const base64 = await convertToBase64(file);
      const { data } = await axios.post(
        `${utils_service}/api/utils/resume-analyser`,
        {
          pdfBase64: base64,
        }
      );
      setResponse(data);
      toast.success("Resume analyzed successfully!");
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const resetDialog = () => {
    setFile(null);
    setResponse(null);
    setOpen(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return "bg-green-100 dark:bg-green-900/30";
    if (score >= 60) return "bg-yellow-100 dark:bg-yellow-900/30";
    return "bg-red-100 dark:bg-red-900/30";
  };

  const getPriorityColor = (priority: string) => {
    if (priority === "high")
      return "bg-red-100 dark:bg-red-900/30 text-red-600 border-red-200 dark:border-red-800";
    if (priority === "medium")
      return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 border-yellow-200 dark:border-yellow-800";
    return "bg-blue-100 dark:bg-blue-900/30 text-blue-600 border-blue-200 dark:border-blue-800";
  };

  return (
    <MotionReveal as="section" className="max-w-7xl mx-auto px-4 py-16 tool-section resume-section">
      <div className="resume-feature-shell">
        <div className="resume-feature-copy">
          <div className="feature-overline resume-overline">THE RESUME STUDIO</div>
          <h2 className="feature-display-title">
            Make your experience <em><FreehandUnderline>stand out.</FreehandUnderline></em>
          </h2>
          <p className="feature-lede">
            Give your resume a clear, confident first impression. Get an ATS
            compatibility score, practical feedback, and focused ways to improve.
          </p>
          <div className="resume-feature-points">
            <div><FileCheck size={17} /><span>Compatibility score</span></div>
            <div><ScanSearch size={17} /><span>Section-by-section feedback</span></div>
            <div><Sparkles size={17} /><span>Clear next steps</span></div>
          </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="gap-2 h-12 px-8 resume-feature-cta">
              <FileText size={18} />
              Review My Resume
              <ArrowRight size={18} />
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {!response ? (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl flex items-center gap-2">
                    <FileText className="text-primary" />
                    Upload Your Resume
                  </DialogTitle>
                  <DialogDescription>
                    Upload your resume in PDF format to get an instant ATS
                    compatibility analysis
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed rounded-lg p-12 text-center cursor
pointer hover:border-blue-500 transition-colors"
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div
                        className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue
900/30 flex items-center justify-center"
                      >
                        <Upload size={32} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">
                          {file ? file.name : "Click to upload your resume"}
                        </p>
                        <p className="text-sm opacity-60">
                          PDF format only, maximum 25 MB
                        </p>
                      </div>
                      {file && (
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle2 size={18} />
                          <span className="text-sm font-medium">
                            File uploaded successfully
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                  />

                  <Button
                    onClick={analyzeResume}
                    disabled={loading || !file}
                    className="w-full h-11 gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Analyzing Your Resume...
                      </>
                    ) : (
                      <>
                        <Zap size={18} />
                        Analyze Resume
                      </>
                    )}
                  </Button>
                </div>
              </>
            ) : (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl flex items-center gap-2">
                    <FileCheck className="text-red-500" />
                    Your Resume Analysis
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-6 py-4">
                  {/* Overall Score */}
                  <div
                    className={`p-6 rounded-lg ${getScoreBgColor(
                      response.atsScore
                    )} border-2`}
                  >
                    <div className="text-center">
                      <p className="text-sm font-medium opacity-70 mb-2">
                        ATS Compatibility Score
                      </p>
                      <div
                        className={`text-6xl font-bold ${getScoreColor(
                          response.atsScore
                        )}`}
                      >
                        {response.atsScore}
                      </div>
                      <p className="text-sm opacity-70 mt-2">out of 100</p>
                    </div>
                  </div>

                  {/* Summary */}
                  <div
                    className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border 
border-blue-200 dark:border-blue-800"
                  >
                    <p className="text-sm leading-relaxed">
                      {response.summary}
                    </p>
                  </div>

                  {/* Score Breakdown */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <TrendingUp size={20} className="text-red-500" />
                      Detailed Score Breakdown
                    </h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {Object.entries(response.scoreBreakdown).map(
                        ([key, value]) => (
                          <div key={key} className="p-4 rounded-lg border">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-semibold capitalize">{key}</p>
                              <span
                                className={`text-lg font-bold ${getScoreColor(
                                  value.score
                                )}`}
                              >
                                {value.score}%
                              </span>
                            </div>
                            <p className="text-xs opacity-70">
                              {value.feedback}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Strengths */}
                  <div
                    className="p-4 rounded-lg bg-green-50 dark:bg-green-950/30 border 
border-green-200 dark:border-green-800"
                  >
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle2 size={18} className="text-green-600" />
                      What Your Resume Does Well
                    </h3>
                    <ul className="space-y-2">
                      {response.strengths.map((strength, index) => (
                        <li
                          key={index}
                          className="text-sm flex items-start gap-2"
                        >
                          <span className="text-green-600 mt-0.5">✓</span>
                          <span>{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Suggestions */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <AlertTriangle size={20} className="text-red-500" />
                      Recommendations for Improvement
                    </h3>
                    <div className="space-y-3">
                      {response.suggestions.map((suggestion, index) => (
                        <div key={index} className="p-4 rounded-lg border">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <h4 className="font-semibold text-sm">
                              {suggestion.category}
                            </h4>
                            <span
                              className={`text-xs px-2 py-1 rounded-full border 
${getPriorityColor(suggestion.priority)}`}
                            >
                              {suggestion.priority}
                            </span>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="font-medium opacity-70">
                                Issue:{" "}
                              </span>
                              <span className="opacity-80">
                                {suggestion.issue}
                              </span>
                            </div>
                            <div>
                              <span className="font-medium opacity-70">
                                Fix:{" "}
                              </span>
                              <span className="opacity-80">
                                {suggestion.recommendation}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={resetDialog}
                    variant="outline"
                    className="w-full"
                  >
                    Analyze Another Resume
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
        <div className="resume-artwork layered-artwork" aria-hidden="true">
          <div className="resume-preview-stage">
            <Image
              src="/resume-cut-paper-frame.webp"
              alt=""
              fill
              sizes="(max-width: 760px) 100vw, 45vw"
              className="resume-cut-paper-backdrop"
            />
            <div className="resume-paper-card">
              <div className="resume-paper-top"><span /><span /><span /></div>
              <div className="resume-paper-heading">
                <div className="resume-paper-avatar">M</div>
                <div><b>SAMPLE RESUME</b><span>Experience, made clear</span></div>
              </div>
              <div className="resume-paper-rule" />
              <div className="resume-paper-label">PROFESSIONAL SUMMARY</div>
              <div className="resume-paper-line resume-paper-line-long" />
              <div className="resume-paper-line" />
              <div className="resume-paper-label resume-paper-label-spaced">EXPERIENCE</div>
              <div className="resume-paper-job"><i /><span><b>Product Designer</b><small>Impact, clarity, and craft</small></span></div>
              <div className="resume-paper-line resume-paper-line-long" />
              <div className="resume-paper-line resume-paper-line-medium" />
              <div className="resume-paper-skill-row"><span>Research</span><span>Strategy</span><span>Design</span></div>
            </div>
            <div className="resume-score-card">
              <div className="resume-score-icon"><TrendingUp size={17} /></div>
              <div className="resume-score-copy"><span>SAMPLE ATS MATCH</span><b>86<span>/100</span></b></div>
              <div className="resume-score-track"><i /></div>
              <small><CheckCircle2 size={13} /> Example score preview</small>
            </div>
            <div className="resume-guide-note">
              <span className="resume-guide-avatar"><Image src="/chinatsu-character.webp" alt="" fill sizes="44px" /></span>
              <span><b>Chinatsu’s tip</b><small>Check your résumé before applying.</small></span>
              <Sparkles size={17} />
            </div>
          </div>
        </div>
      </div>
    </MotionReveal>
  );
};

export default ResumeAnalyzer;
