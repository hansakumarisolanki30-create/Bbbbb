import { Globe, ShieldCheck } from 'lucide-react';
import { InfoModalType, Language, ViewRoute } from '../types/portal';
import { BrandMark, BrandWordmark } from './BrandLogo';

interface FooterProps {
  lang: Language;
  onNavigate: (route: ViewRoute) => void;
  onFilterExam: (examId: string) => void;
  onOpenInfo: (info: InfoModalType) => void;
}

export function Footer({ lang, onNavigate, onFilterExam, onOpenInfo }: FooterProps) {
  return (
    <footer className="no-print mt-12 bg-white border-t border-stone-200/90">
      <div className="max-w-[1380px] mx-auto px-4 lg:px-6 py-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="group flex items-center gap-2.5 text-left cursor-pointer"
            >
              <BrandMark
                size={34}
                className="drop-shadow-xs transition-transform duration-200 group-hover:scale-[1.04]"
              />
              <BrandWordmark size="sm" />
            </button>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'gu'
                ? 'ભારતજ્ઞાનપથ — GPSC, UPSC, GSSSB, GPSSB, પોલીસ, SSC અને રેલવે પરીક્ષાઓની તૈયારી કરતા વિદ્યાર્થીઓ માટેનું સ્વતંત્ર દ્વિભાષી ડિજિટલ કરંટ અફેર્સ પોર્ટલ.'
                : 'BharatGyanPath — an independent bilingual digital portal delivering daily current affairs, exam takeaways, and practice quizzes for GPSC, UPSC, GSSSB, Police, SSC, and Railway aspirants.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                {lang === 'gu' ? 'સત્તાવાર સ્ત્રોત આધારિત' : 'Official-Source Verified'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-teal-700" />
                {lang === 'gu' ? 'ગુજરાતી + English' : 'Gujarati + English'}
              </span>
            </div>
          </div>

          {/* Link Columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
            <div className="space-y-2.5">
              <h2 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                {lang === 'gu' ? 'અભ્યાસ વિભાગ' : 'Explore'}
              </h2>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <button type="button" onClick={() => onNavigate('landing')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'મુખ્ય પરિચય (લેન્ડિંગ)' : 'Welcome & Sign Up'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('home')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'આજનું કરંટ અફેર્સ' : "Today's Digest"}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('board')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'ગુજરાત બોર્ડ (ધો. 6–12)' : 'Gujarat Board (Std 6–12)'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('competitive')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'ગુજરાત સ્પર્ધાત્મક પરીક્ષાઓ' : 'Gujarat Competitive Exams'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('rank')} className="font-bold text-[#0F766E] hover:underline cursor-pointer">
                    {lang === 'gu' ? 'BharatGyanRank (CBRT માર્ક્સ & રેંક)' : 'BharatGyanRank (CBRT Rank)'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('quiz')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'દૈનિક અને કસ્ટમ ક્વિઝ' : 'Daily & Custom Quiz'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('notes')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'પ્રિન્ટ-રેડી PDF નોટ્સ' : 'PDF Study Notes'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('plans')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'સ્ટડી પાસ' : 'Study Passes'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('saved')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'સાચવેલા આર્ટિકલ્સ' : 'Saved Revision'}
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                {lang === 'gu' ? 'મુખ્ય પરીક્ષાઓ' : 'Target Exams'}
              </h2>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <button type="button" onClick={() => onFilterExam('UPSC_CSE')} className="hover:text-teal-700 cursor-pointer text-left">
                    UPSC Civil Services
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onFilterExam('GPSC_CLASS_1_2')} className="hover:text-teal-700 cursor-pointer text-left">
                    GPSC Class 1 & 2 (GAS / GCS)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onFilterExam('GPSC_DYSO')} className="hover:text-teal-700 cursor-pointer text-left">
                    GPSC DySO / STI Class 3
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onFilterExam('GSSSB_CCE')} className="hover:text-teal-700 cursor-pointer text-left">
                    GSSSB CCE Class 3
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onFilterExam('GPRB_POLICE')} className="hover:text-teal-700 cursor-pointer text-left">
                    Gujarat Police — Constable & PSI
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                {lang === 'gu' ? 'પોર્ટલ અને નીતિ' : 'Portal & Policies'}
              </h2>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <button type="button" onClick={() => onOpenInfo('about')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'BharatGyanPath વિશે' : 'About BharatGyanPath'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('editorial')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'સંપાદકીય અને સ્ત્રોત નીતિ' : 'Editorial & Sources Policy'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('contact')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'સંપર્ક અને પ્રતિસાદ' : 'Contact & Feedback'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('advertise')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'જાહેરાત અને સ્પોન્સરશિપ' : 'Advertise With Us'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('privacy')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'પ્રાઇવસી પોલિસી' : 'Privacy Policy'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('terms')} className="hover:text-teal-700 cursor-pointer">
                    {lang === 'gu' ? 'નિયમો અને શરતો' : 'Terms & Conditions'}
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="pt-5 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© 2026 BharatGyanPath · {lang === 'gu' ? 'MSME (Udyam) નોંધાયેલ શૈક્ષણિક વ્યવસાય' : 'MSME (Udyam) Registered Education Business'}</p>
          <button
            type="button"
            onClick={() => onOpenInfo('disclaimer')}
            className="hover:text-teal-700 cursor-pointer"
          >
            {lang === 'gu' ? 'સ્વતંત્ર શૈક્ષણિક ડિસ્ક્લેમર' : 'Editorial Independence & Disclaimer'}
          </button>
        </div>
      </div>
    </footer>
  );
}
