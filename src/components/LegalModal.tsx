import React, { useState } from 'react';
import { Shield, FileText, Scale, UserCheck } from 'lucide-react';

export type LegalTab = 'privacy' | 'terms' | 'grievance' | 'security';

interface LegalModalProps {
  isOpen: boolean;
  initialTab?: LegalTab;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, initialTab = 'privacy', onClose }) => {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-retro-cocoa/70 backdrop-blur-xs select-none">
      <div className="retro-window max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden bg-retro-surface">
        {/* Header */}
        <div className="bg-retro-mint border-b-[3px] border-retro-cocoa px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Scale className="w-4 h-4 text-retro-cocoa" />
            <span className="font-extrabold text-xs uppercase tracking-wider text-retro-cocoa font-mono">
              LEGAL_COMPLIANCE_AND_POLICIES.DOC
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-6 h-6 rounded bg-retro-coral border-2 border-retro-cocoa flex items-center justify-center font-bold text-xs text-white shadow-[1px_1px_0px_#34201F]"
          >
            ✕
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b-2 border-retro-cocoa bg-retro-cream p-1 sm:p-1.5 gap-1 sm:gap-1.5 overflow-x-auto text-xs font-mono font-bold no-scrollbar">
          <button
            onClick={() => setActiveTab('privacy')}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border-2 border-retro-cocoa transition-all flex items-center space-x-1 sm:space-x-1.5 whitespace-nowrap flex-shrink-0 text-[11px] sm:text-xs ${
              activeTab === 'privacy'
                ? 'bg-retro-surface shadow-retro-sm text-retro-cocoa'
                : 'bg-transparent border-transparent hover:bg-retro-surface/50 text-retro-cocoa/70'
            }`}
          >
            <Shield className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Privacy Policy</span>
          </button>

          <button
            onClick={() => setActiveTab('terms')}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border-2 border-retro-cocoa transition-all flex items-center space-x-1 sm:space-x-1.5 whitespace-nowrap flex-shrink-0 text-[11px] sm:text-xs ${
              activeTab === 'terms'
                ? 'bg-retro-surface shadow-retro-sm text-retro-cocoa'
                : 'bg-transparent border-transparent hover:bg-retro-surface/50 text-retro-cocoa/70'
            }`}
          >
            <FileText className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Terms of Service</span>
          </button>

          <button
            onClick={() => setActiveTab('grievance')}
            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border-2 border-retro-cocoa transition-all flex items-center space-x-1 sm:space-x-1.5 whitespace-nowrap flex-shrink-0 text-[11px] sm:text-xs ${
              activeTab === 'grievance'
                ? 'bg-retro-surface shadow-retro-sm text-retro-cocoa'
                : 'bg-transparent border-transparent hover:bg-retro-surface/50 text-retro-cocoa/70'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Grievance Officer</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto max-h-[60vh] text-xs font-mono text-retro-cocoa space-y-4 leading-relaxed">
          {activeTab === 'privacy' && (
            <div className="space-y-3">
              <h3 className="text-sm font-black uppercase text-retro-cocoa border-b border-retro-cocoa/20 pb-1">
                Privacy Policy & Zero-Knowledge Architecture
              </h3>
              <p className="text-[11px] text-retro-cocoa/80">
                <strong>Last Updated:</strong> November 2026. Compliant with the <em>Digital Personal Data Protection (DPDP) Act, 2023 (India)</em>, the <em>General Data Protection Regulation (GDPR - EU)</em>, and <em>CCPA (California)</em>.
              </p>

              <div className="bg-retro-mint/30 p-3 rounded-lg border border-retro-cocoa/30 font-bold">
                🔒 ZERO-KNOWLEDGE GUARANTEE: ShrinkIMG operates 100% on client-side memory. Your images, files, metadata, and data are NEVER uploaded, stored, logged, or transferred to our servers or any cloud service.
              </div>

              <h4 className="font-bold text-xs uppercase pt-2">1. Data Collection & Processing</h4>
              <p>
                When you drag and drop images onto ShrinkIMG, all compression, resizing, and ZIP packaging algorithms run locally inside your browser using HTML5 Canvas and WebAssembly. No image data is accessible to the operator, third parties, or internet service providers.
              </p>

              <h4 className="font-bold text-xs uppercase pt-2">2. Cookies & Advertising</h4>
              <p>
                ShrinkIMG does not store tracking cookies. Third-party advertising partners (such as Google AdSense) may serve programmatic display ads. These partners may use cookies to serve ads based on user visits to this and other websites on the internet. You may opt out of personalized advertising by visiting Google Ads Settings.
              </p>

              <h4 className="font-bold text-xs uppercase pt-2">3. Indian DPDP Act 2023 Compliance</h4>
              <p>
                Under the DPDP Act 2023, ShrinkIMG acts strictly as a local software utility and does not assume the role of a data fiduciary collecting personal digital data. No biometric, face-recognition, or identifying information is harvested.
              </p>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-3">
              <h3 className="text-sm font-black uppercase text-retro-cocoa border-b border-retro-cocoa/20 pb-1">
                Terms of Service & Absolute Limitation of Liability
              </h3>
              <p className="text-[11px] text-retro-cocoa/80">
                Governed under the <em>Information Technology Act, 2000 (India)</em> and International Commercial Software Laws.
              </p>

              <h4 className="font-bold text-xs uppercase pt-2">1. "AS-IS" Warranty Disclaimer</h4>
              <p className="bg-retro-coral/10 p-2.5 rounded border border-retro-coral/30">
                SHRINKIMG IS PROVIDED STRICTLY "AS IS", "WITH ALL FAULTS", AND "AS AVAILABLE", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NONINFRINGEMENT.
              </p>

              <h4 className="font-bold text-xs uppercase pt-2">2. Complete Limitation of Liability</h4>
              <p>
                In no event shall the developer, owner, or operators of ShrinkIMG be liable for any direct, indirect, incidental, special, exemplary, or consequential damages (including, but not limited to, loss of data, file corruption, computer crash, business interruption, or loss of profits) arising in any way out of the use of this software, even if advised of the possibility of such damage.
              </p>

              <h4 className="font-bold text-xs uppercase pt-2">3. Intellectual Property Rights</h4>
              <p>
                You retain 100% full, exclusive ownership and copyright of any photos or documents you compress. ShrinkIMG claims zero ownership, license, or right over any content processed on your device.
              </p>

              <h4 className="font-bold text-xs uppercase pt-2">4. Acceptable Use</h4>
              <p>
                You agree not to use ShrinkIMG to encode, conceal, or process illegal media, including Child Sexual Abuse Material (CSAM), non-consensual imagery, or malicious steganography payloads. Violations of Indian IT Act Section 67 will be reported to CERT-In and law enforcement.
              </p>
            </div>
          )}

          {activeTab === 'grievance' && (
            <div className="space-y-3">
              <h3 className="text-sm font-black uppercase text-retro-cocoa border-b border-retro-cocoa/20 pb-1">
                Grievance Officer (Rule 3(2) of IT Rules, 2021)
              </h3>
              <p>
                In accordance with the <em>Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021</em>, the contact details of the Grievance Officer for ShrinkIMG are provided below:
              </p>

              <div className="bg-retro-cream p-4 rounded-xl border-2 border-retro-cocoa space-y-2">
                <div>
                  <span className="font-bold uppercase text-[11px] text-retro-cocoa/70 block">Grievance Officer:</span>
                  <span className="font-black text-sm text-retro-cocoa">Siddhant Kale</span>
                </div>
                <div>
                  <span className="font-bold uppercase text-[11px] text-retro-cocoa/70 block">Official Support & Legal Contact:</span>
                  <span className="font-bold text-retro-cocoa text-xs">legal@shrinkimg.in</span>
                </div>
                <div>
                  <span className="font-bold uppercase text-[11px] text-retro-cocoa/70 block">Jurisdiction:</span>
                  <span className="font-bold text-retro-cocoa text-xs">Maharashtra, Republic of India</span>
                </div>
                <div>
                  <span className="font-bold uppercase text-[11px] text-retro-cocoa/70 block">Grievance Redressal Timeline:</span>
                  <span className="text-[11px] text-retro-cocoa/80">
                    Complaints received will be acknowledged within 24 hours and addressed within 15 days as stipulated under Rule 3(2).
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t-2 border-retro-cocoa bg-retro-cream flex justify-end">
          <button
            onClick={onClose}
            className="retro-btn px-5 py-1.5 bg-retro-gold text-retro-cocoa font-mono font-black text-xs"
          >
            I UNDERSTAND & CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
