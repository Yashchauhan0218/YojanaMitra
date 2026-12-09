import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { fetchSchemeById, checkEligibility } from '../lib/api';
import type { Scheme, SchemeEvaluation } from '../lib/types';
import {
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  FileText,
  HelpCircle,
  XCircle,
  Landmark,
  Scale,
  Sparkles,
} from 'lucide-react';

export default function SchemeDetailPage() {
  const { id: schemeId } = useParams<{ id: string }>();

  const { language } = useLanguage();
  const isHi = language === 'hi';

  const [scheme, setScheme] = useState<Scheme | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Quick Eligibility Evaluation State
  const [userAge, setUserAge] = useState('');
  const [userGender, setUserGender] = useState('');
  const [userIncome, setUserIncome] = useState('');
  const [userOccupation, setUserOccupation] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<SchemeEvaluation | null>(null);
  const [explanationText, setExplanationText] = useState<string | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);

  useEffect(() => {
    async function loadScheme() {
      if (!schemeId) return;
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetchSchemeById(schemeId);
        setScheme(res.scheme);
      } catch (err: any) {
        setError(err.message || 'Scheme not found.');
      } finally {
        setIsLoading(false);
      }
    }
    loadScheme();
  }, [schemeId]);

  const handleQuickCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scheme) return;

    setIsEvaluating(true);
    setEvaluationResult(null);
    setExplanationText(null);
    setEvalError(null);

    const profile: Record<string, any> = {};
    if (userAge) profile.age = parseInt(userAge, 10);
    if (userGender) profile.gender = userGender;
    if (userIncome) profile.annual_income = parseFloat(userIncome);
    if (userOccupation) profile.occupation = userOccupation;

    try {
      // When schemeId is passed the backend returns { evaluation, explanation }
      // (single-scheme mode) rather than { results: { potentiallyEligible, ... } }
      const res = await checkEligibility({
        profile,
        schemeId: scheme.id,
        language,
        includeExplanations: true,
      }) as any;

      // --- Single-scheme response ---
      if (res.evaluation) {
        const evalItem: SchemeEvaluation = {
          ...res.evaluation,
          explanation: res.explanation
            ? { explanation: res.explanation.explanation ?? res.explanation, isAiGenerated: res.explanation.isAiGenerated ?? false, source: res.explanation.source ?? '' }
            : undefined,
        };
        setEvaluationResult(evalItem);
        setExplanationText(res.explanation?.explanation ?? null);
        return;
      }

      // --- Multi-scheme response (fallback) ---
      if (res.results) {
        const found =
          res.results.potentiallyEligible?.[0] ||
          res.results.needsInformation?.[0] ||
          res.results.notEligible?.[0];
        if (found) {
          setEvaluationResult(found);
          setExplanationText(found.explanation?.explanation || null);
        }
      }
    } catch (err: any) {
      console.error('Evaluation check error:', err);
      setEvalError(err.message || 'Unable to evaluate eligibility. Please ensure the backend is running.');
    } finally {
      setIsEvaluating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-civic-ivory flex items-center justify-center p-6 text-center">
        <div className="space-y-3">
          <div className="w-8 h-8 border-2 border-civic-forest border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-civic-muted font-medium">
            {isHi ? 'à¤ªà¥à¤°à¤®à¤¾à¤£à¤¿à¤¤ à¤¯à¥‹à¤œà¤¨à¤¾ à¤•à¤¾ à¤µà¤¿à¤µà¤°à¤£ à¤²à¥‹à¤¡ à¤¹à¥‹ à¤°à¤¹à¤¾ à¤¹à¥ˆ...' : 'Loading verified scheme details...'}
          </p>
        </div>
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <div className="min-h-screen bg-civic-ivory flex items-center justify-center p-6 text-center">
        <div className="bg-white border border-civic-border rounded-xl p-8 max-w-md w-full shadow-xs">
          <XCircle className="w-10 h-10 text-[#8E3030] mx-auto mb-3" />
          <h2 className="text-lg font-bold text-civic-text mb-1">
            {isHi ? 'à¤¯à¥‹à¤œà¤¨à¤¾ à¤¨à¤¹à¥€à¤‚ à¤®à¤¿à¤²à¥€' : 'Scheme Not Found'}
          </h2>
          <p className="text-xs text-civic-muted mb-5">{error || 'Requested scheme does not exist.'}</p>
          <Link
            to="/schemes"
            className="inline-flex px-4 py-2 bg-civic-forest hover:bg-civic-green text-white font-semibold rounded-lg text-xs transition"
          >
            {isHi ? 'à¤¯à¥‹à¤œà¤¨à¤¾ à¤¨à¤¿à¤°à¥à¤¦à¥‡à¤¶à¤¿à¤•à¤¾ à¤ªà¤° à¤µà¤¾à¤ªà¤¸ à¤œà¤¾à¤à¤‚' : 'Back to Directory'}
          </Link>
        </div>
      </div>
    );
  }

  const primaryTitle = isHi ? scheme.titleHi : scheme.titleEn;
  const secondaryTitle = isHi ? scheme.titleEn : scheme.titleHi;
  const summary = isHi ? scheme.summaryHi : scheme.summaryEn;
  const details = isHi ? scheme.detailsHi || scheme.summaryHi : scheme.detailsEn || scheme.summaryEn;
  const benefits = isHi ? scheme.benefitsHi : scheme.benefitsEn;

  return (
    <div className="bg-civic-ivory min-h-screen py-8 sm:py-12 text-civic-text">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Back Link */}
        <Link
          to="/schemes"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-civic-forest hover:text-civic-green mb-5 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isHi ? 'à¤¯à¥‹à¤œà¤¨à¤¾ à¤¨à¤¿à¤°à¥à¤¦à¥‡à¤¶à¤¿à¤•à¤¾ à¤ªà¤° à¤µà¤¾à¤ªà¤¸' : 'Back to Directory'}</span>
        </Link>

        {/* Scheme Header Card (Civic Editorial Authority Card) */}
        <div className="bg-white rounded-xl border border-civic-border p-6 sm:p-8 mb-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-civic-sage text-civic-forest border border-civic-border">
                {scheme.category}
              </span>
              <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-civic-ivory text-civic-muted border border-civic-border">
                {scheme.code}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-medium text-civic-forest">
              <Landmark className="w-3.5 h-3.5 text-civic-green" />
              <span>
                {scheme.level === 'CENTRAL'
                  ? isHi
                    ? 'à¤•à¥‡à¤‚à¤¦à¥à¤°à¥€à¤¯ à¤¸à¤°à¤•à¤¾à¤°'
                    : 'Central Government'
                  : scheme.state}
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-civic-text leading-tight mb-2 tracking-tight">
            {primaryTitle}
          </h1>
          <p className="text-xs sm:text-sm text-civic-muted mb-4 font-normal">{secondaryTitle}</p>

          <p className="text-sm text-civic-text/90 leading-relaxed mb-6 font-normal">{summary}</p>

          {/* Action and Source Links */}
          <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-civic-border">
            {scheme.applicationUrl && (
              <a
                href={scheme.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-civic-forest hover:bg-civic-green text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-xs"
              >
                <span>{isHi ? 'à¤†à¤§à¤¿à¤•à¤¾à¤°à¤¿à¤• à¤†à¤µà¥‡à¤¦à¤¨ à¤ªà¥‹à¤°à¥à¤Ÿà¤²' : 'Official Application Portal'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href={scheme.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg border border-civic-border bg-white hover:bg-civic-ivory text-civic-text font-semibold text-xs transition flex items-center gap-1.5"
            >
              <span>{isHi ? 'à¤®à¤‚à¤¤à¥à¤°à¤¾à¤²à¤¯ à¤¦à¤¿à¤¶à¤¾à¤¨à¤¿à¤°à¥à¤¦à¥‡à¤¶' : 'Ministry Guidelines'}</span>
              <ExternalLink className="w-3.5 h-3.5 text-civic-muted" />
            </a>

            <div className="ml-auto text-xs text-civic-muted flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>
                {isHi ? 'à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¨ à¤¤à¤¿à¤¥à¤¿:' : 'Verified on:'}{' '}
                {new Date(scheme.verifiedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        {/* Two-Column Grid: Details & Criteria vs Quick Eligibility Check */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Key Benefits Card */}
            <div className="bg-white rounded-xl border border-civic-border p-5 sm:p-6 shadow-xs">
              <h2 className="text-base font-bold text-civic-text mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-civic-green" />
                <span>{isHi ? 'à¤¯à¥‹à¤œà¤¨à¤¾ à¤•à¥‡ à¤ªà¥à¤°à¤®à¥à¤– à¤²à¤¾à¤­ à¤à¤µà¤‚ à¤¸à¤¹à¤¾à¤¯à¤¤à¤¾' : 'Key Scheme Benefits & Assistance'}</span>
              </h2>
              <div className="bg-civic-ivory border border-civic-border rounded-lg p-4 text-xs sm:text-sm text-civic-text leading-relaxed font-medium">
                {benefits}
              </div>
            </div>

            {/* In-Depth Details */}
            <div className="bg-white rounded-xl border border-civic-border p-5 sm:p-6 shadow-xs">
              <h2 className="text-base font-bold text-civic-text mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-civic-green" />
                <span>{isHi ? 'à¤µà¤¿à¤¸à¥à¤¤à¥ƒà¤¤ à¤µà¤¿à¤µà¤°à¤£ à¤à¤µà¤‚ à¤‰à¤¦à¥à¤¦à¥‡à¤¶à¥à¤¯' : 'Detailed Overview & Objectives'}</span>
              </h2>
              <p className="text-xs sm:text-sm text-civic-text/90 leading-relaxed whitespace-pre-line font-normal">
                {details}
              </p>
            </div>

            {/* Mandatory Criteria List */}
            <div className="bg-white rounded-xl border border-civic-border p-5 sm:p-6 shadow-xs">
              <h2 className="text-base font-bold text-civic-text mb-3 flex items-center gap-2">
                <Scale className="w-4 h-4 text-civic-green" />
                <span>{isHi ? 'à¤…à¤¨à¤¿à¤µà¤¾à¤°à¥à¤¯ à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤¶à¤°à¥à¤¤à¥‡à¤‚ (à¤¨à¤¿à¤¯à¤® à¤‡à¤‚à¤œà¤¨)' : 'Mandatory Eligibility Criteria'}</span>
              </h2>

              {scheme.criteria && scheme.criteria.length > 0 ? (
                <div className="space-y-2.5">
                  {scheme.criteria.map((c, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-3 p-3 rounded-lg border border-civic-border bg-civic-ivory/40 text-xs"
                    >
                      <div>
                        <span className="font-bold text-civic-text block mb-0.5">
                          {isHi ? c.labelHi : c.labelEn}
                        </span>
                        <span className="text-[11px] text-civic-muted font-mono">
                          {c.field} {c.operator} {JSON.stringify(c.value)}
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-civic-sage text-civic-forest border border-civic-border shrink-0">
                        {isHi ? 'à¤…à¤¨à¤¿à¤µà¤¾à¤°à¥à¤¯' : 'Mandatory'}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-civic-muted italic">
                  {isHi ? 'à¤¸à¤¾à¤°à¥à¤µà¤­à¥Œà¤®à¤¿à¤• à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤²à¤¾à¤—à¥‚ à¤¹à¥ˆà¥¤' : 'Universal public eligibility applies.'}
                </p>
              )}
            </div>

            {/* Official Sources Citation */}
            {scheme.sources && scheme.sources.length > 0 && (
              <div className="bg-white rounded-xl border border-civic-border p-5 sm:p-6 shadow-xs">
                <h2 className="text-base font-bold text-civic-text mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-civic-green" />
                  <span>{isHi ? 'à¤ªà¥à¤°à¤®à¤¾à¤£à¤¿à¤¤ à¤¸à¤°à¤•à¤¾à¤°à¥€ à¤¸à¥à¤°à¥‹à¤¤' : 'Official Data Sources'}</span>
                </h2>
                <div className="space-y-2">
                  {scheme.sources.map((src, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between text-xs p-2.5 rounded-lg border border-civic-border bg-civic-ivory/30"
                    >
                      <span className="font-medium text-civic-text">{src.title}</span>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-civic-forest hover:underline flex items-center gap-1 font-semibold"
                      >
                        <span>{src.sourceType}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Eligibility Evaluator Sidebar (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-xl border border-civic-border p-5 sm:p-6 shadow-xs sticky top-24">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-civic-saffron" />
                <h3 className="text-base font-bold text-civic-text">
                  {isHi ? 'à¤¤à¥à¤µà¤°à¤¿à¤¤ à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤œà¤¾à¤‚à¤š' : 'Check Your Eligibility'}
                </h3>
              </div>
              <p className="text-xs text-civic-muted mb-4 leading-relaxed font-normal">
                {isHi
                  ? 'à¤…à¤ªà¤¨à¤¾ à¤µà¤¿à¤µà¤°à¤£ à¤¦à¤°à¥à¤œ à¤•à¤°à¥‡à¤‚ à¤”à¤° à¤¨à¤¿à¤¯à¤® à¤‡à¤‚à¤œà¤¨ à¤¸à¥‡ à¤¤à¥à¤°à¤‚à¤¤ à¤…à¤ªà¤¨à¥€ à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤œà¤¾à¤‚à¤šà¥‡à¤‚à¥¤'
                  : 'Enter your basic details to test deterministic rule compliance instantly.'}
              </p>

              <form onSubmit={handleQuickCheck} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-civic-text mb-1">
                    {isHi ? 'à¤†à¤ªà¤•à¥€ à¤†à¤¯à¥ (Age in Years)' : 'Age (Years)'}
                  </label>
                  <input
                    type="number"
                    value={userAge}
                    onChange={(e) => setUserAge(e.target.value)}
                    placeholder="e.g. 25"
                    className="w-full px-3 py-2 rounded-lg border border-civic-border text-xs focus:outline-none focus:border-civic-forest bg-civic-ivory/30 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-civic-text mb-1">
                    {isHi ? 'à¤²à¤¿à¤‚à¤— (Gender)' : 'Gender'}
                  </label>
                  <select
                    value={userGender}
                    onChange={(e) => setUserGender(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-civic-border text-xs focus:outline-none focus:border-civic-forest bg-civic-ivory/30 focus:bg-white text-civic-text"
                  >
                    <option value="">{isHi ? 'à¤šà¤¯à¤¨ à¤•à¤°à¥‡à¤‚' : 'Select'}</option>
                    <option value="MALE">{isHi ? 'à¤ªà¥à¤°à¥à¤· (Male)' : 'Male'}</option>
                    <option value="FEMALE">{isHi ? 'à¤®à¤¹à¤¿à¤²à¤¾ (Female)' : 'Female'}</option>
                    <option value="OTHER">{isHi ? 'à¤…à¤¨à¥à¤¯ (Other)' : 'Other'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-civic-text mb-1">
                    {isHi ? 'à¤µà¥à¤¯à¤µà¤¸à¤¾à¤¯ (Occupation)' : 'Occupation'}
                  </label>
                  <select
                    value={userOccupation}
                    onChange={(e) => setUserOccupation(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-civic-border text-xs focus:outline-none focus:border-civic-forest bg-civic-ivory/30 focus:bg-white text-civic-text"
                  >
                    <option value="">{isHi ? 'à¤šà¤¯à¤¨ à¤•à¤°à¥‡à¤‚' : 'Select'}</option>
                    <option value="FARMER">{isHi ? 'à¤•à¤¿à¤¸à¤¾à¤¨ (Farmer)' : 'Farmer'}</option>
                    <option value="STUDENT">{isHi ? 'à¤›à¤¾à¤¤à¥à¤° (Student)' : 'Student'}</option>
                    <option value="VENDOR">{isHi ? 'à¤°à¥‡à¤¹à¤¡à¤¼à¥€-à¤ªà¤Ÿà¤°à¥€ à¤µà¥‡à¤‚à¤¡à¤° (Street Vendor)' : 'Street Vendor'}</option>
                    <option value="DAILY_WAGE_WORKER">{isHi ? 'à¤¦à¥ˆà¤¨à¤¿à¤• à¤®à¤œà¤¦à¥‚à¤° (Daily Wage Worker)' : 'Daily Wage Worker'}</option>
                    <option value="OTHER">{isHi ? 'à¤…à¤¨à¥à¤¯ (Other)' : 'Other'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-civic-text mb-1">
                    {isHi ? 'à¤µà¤¾à¤°à¥à¤·à¤¿à¤• à¤ªà¤¾à¤°à¤¿à¤µà¤¾à¤°à¤¿à¤• à¤†à¤¯ (â‚¹)' : 'Annual Household Income (â‚¹)'}
                  </label>
                  <input
                    type="number"
                    value={userIncome}
                    onChange={(e) => setUserIncome(e.target.value)}
                    placeholder="e.g. 150000"
                    className="w-full px-3 py-2 rounded-lg border border-civic-border text-xs focus:outline-none focus:border-civic-forest bg-civic-ivory/30 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isEvaluating}
                  className="w-full py-2.5 bg-civic-forest hover:bg-civic-green text-white font-semibold rounded-lg text-xs transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-60"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>
                    {isEvaluating
                      ? isHi
                        ? 'à¤œà¤¾à¤‚à¤š à¤¹à¥‹ à¤°à¤¹à¥€ à¤¹à¥ˆ...'
                        : 'Evaluating...'
                      : isHi
                      ? 'à¤®à¥‡à¤°à¥€ à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤œà¤¾à¤‚à¤šà¥‡à¤‚'
                      : 'Evaluate Eligibility'}
                  </span>
                </button>
              </form>

              {/* Evaluation Error */}
              {evalError && (
                <div className="mt-4 bg-[#FCEEEE] text-[#8E3030] p-3 rounded-lg border border-[#F4C7C7] text-xs font-medium flex items-start gap-2">
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#8E3030]" />
                  <span>{evalError}</span>
                </div>
              )}

              {/* Evaluation Result Feedback */}
              {evaluationResult && (
                <div className="mt-4 pt-4 border-t border-civic-border">
                  <div className="mb-3">
                    {evaluationResult.status === 'POTENTIALLY_ELIGIBLE' && (
                      <div className="bg-[#EAF4EE] text-[#1B6A47] p-3 rounded-lg border border-[#C8E6D3] text-xs font-bold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[#1B6A47]" />
                        <span>{isHi ? 'à¤¬à¤§à¤¾à¤ˆ! à¤†à¤ª à¤‡à¤¸ à¤¯à¥‹à¤œà¤¨à¤¾ à¤•à¥‡ à¤²à¤¿à¤ à¤¸à¤‚à¤­à¤¾à¤µà¤¿à¤¤ à¤ªà¤¾à¤¤à¥à¤° à¤¹à¥ˆà¤‚à¥¤' : 'You appear POTENTIALLY ELIGIBLE!'}</span>
                      </div>
                    )}
                    {evaluationResult.status === 'NOT_ELIGIBLE' && (
                      <div className="bg-[#FCEEEE] text-[#8E3030] p-3 rounded-lg border border-[#F4C7C7] text-xs font-bold flex items-center gap-2">
                        <XCircle className="w-4 h-4 shrink-0 text-[#8E3030]" />
                        <span>{isHi ? 'à¤†à¤ª à¤µà¤°à¥à¤¤à¤®à¤¾à¤¨ à¤®à¥‡à¤‚ à¤‡à¤¸ à¤¯à¥‹à¤œà¤¨à¤¾ à¤•à¥€ à¤¶à¤°à¥à¤¤à¥‹à¤‚ à¤•à¥‹ à¤ªà¥‚à¤°à¤¾ à¤¨à¤¹à¥€à¤‚ à¤•à¤°à¤¤à¥‡à¥¤' : 'You are currently NOT ELIGIBLE.'}</span>
                      </div>
                    )}
                    {evaluationResult.status === 'NEEDS_INFORMATION' && (
                      <div className="bg-[#FCF5E8] text-[#9E6714] p-3 rounded-lg border border-[#F5DFB5] text-xs font-bold flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 shrink-0 text-[#9E6714]" />
                        <span>{isHi ? 'à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤¨à¤¿à¤°à¥à¤§à¤¾à¤°à¤£ à¤•à¥‡ à¤²à¤¿à¤ à¤…à¤¤à¤¿à¤°à¤¿à¤•à¥à¤¤ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤šà¤¾à¤¹à¤¿à¤à¥¤' : 'NEEDS ADDITIONAL INFORMATION.'}</span>
                      </div>
                    )}
                  </div>

                  {explanationText && (
                    <div className="text-xs text-civic-text bg-civic-ivory border border-civic-border rounded-lg p-3 leading-relaxed whitespace-pre-line font-normal">
                      <span className="font-bold text-civic-forest block mb-1">
                        {isHi ? 'à¤¨à¤¿à¤¯à¤®-à¤†à¤§à¤¾à¤°à¤¿à¤¤ à¤¸à¥à¤ªà¤·à¥à¤Ÿà¥€à¤•à¤°à¤£:' : 'Grounded Explanation:'}
                      </span>
                      {explanationText}
                    </div>
                  )}
                </div>
              )}

              {/* Authority Disclaimer Note */}
              <div className="mt-4 pt-3 border-t border-civic-border text-[11px] text-civic-muted leading-tight">
                {isHi
                  ? 'à¤…à¤‚à¤¤à¤¿à¤® à¤ªà¤¾à¤¤à¥à¤°à¤¤à¤¾ à¤¨à¤¿à¤°à¥à¤£à¤¯ à¤¸à¤‚à¤¬à¤‚à¤§à¤¿à¤¤ à¤…à¤§à¤¿à¤•à¥ƒà¤¤ à¤®à¤‚à¤¤à¥à¤°à¤¾à¤²à¤¯ à¤¯à¤¾ à¤¨à¥‹à¤¡à¤² à¤à¤œà¥‡à¤‚à¤¸à¥€ à¤¦à¥à¤µà¤¾à¤°à¤¾ à¤¨à¤¿à¤°à¥à¤§à¤¾à¤°à¤¿à¤¤ à¤•à¤¿à¤¯à¤¾ à¤œà¤¾à¤¤à¤¾ à¤¹à¥ˆà¥¤'
                  : 'Final eligibility determination is subject to document verification by the administering ministry/authority.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
