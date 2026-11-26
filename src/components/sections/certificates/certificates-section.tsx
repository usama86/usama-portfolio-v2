"use client";

import Image from "next/image";
import { ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import styles from "./certificates-section.module.css";

export function CertificatesSection() {
  return (
    <section id="certificates" className={`section-shell scroll-mt-24 ${styles.certificateSection}`}>
      <Reveal>
        <SectionHeader eyebrow="Proof" title="Certificates" subtitle="Professional registration and verified technical credentials." />
      </Reveal>

      <div className={styles.credentialsGrid}>
        <Reveal className={`glass rounded-2xl ${styles.registrationCard}`}>
          <a href="/pseb_certificate.pdf" target="_blank" rel="noopener noreferrer" className={styles.preview} aria-label="Open PSEB registration certificate PDF in a new tab">
            <Image
              src="/images/pseb-certificate.png"
              alt="Muhammad Usama's Pakistan Software Export Board registration certificate for December 2026 to November 2027"
              width={1263}
              height={893}
              sizes="(min-width: 1024px) 700px, (min-width: 768px) 65vw, 100vw"
              className={styles.certificateImage}
            />
            <span className={styles.previewHint}>View certificate <ArrowUpRight size={14} aria-hidden="true" /></span>
          </a>
          <div className={styles.registrationDetails}>
            <div className={styles.cardHeading}>
              <div>
                <p className={styles.issuer}>Pakistan Software Export Board</p>
                <h3 className={styles.title}>PSEB Registered Freelancer</h3>
              </div>
              <Badge variant="secondary" className={styles.credentialPill}><ShieldCheck aria-hidden="true" /> Since 2025</Badge>
            </div>
            <p className={styles.description}>Registered with Pakistan Software Export Board as an independent IT professional.</p>
            <dl className={styles.registrationMeta}>
              <div>
                <dt>Registration number</dt>
                <dd>FL21/PSEB/2025/22292</dd>
              </div>
            </dl>
            <div className={styles.cardFooter}>
              <span className={styles.footerLabel}>Professional registration</span>
              <Button asChild variant="outline" className={`rounded-xl ${styles.credentialButton}`}>
                <a href="/pseb_certificate.pdf" target="_blank" rel="noopener noreferrer"><FileText aria-hidden="true" /> View certificate PDF <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.045} className={`glass rounded-2xl ${styles.registrationCard}`}>
          <a href="https://www.hackerrank.com/certificates/34855d16681c" target="_blank" rel="noopener noreferrer" className={styles.preview} aria-label="Open HackerRank Frontend Developer certificate in a new tab">
            <Image
              src="/hackerrank_cert.png"
              alt="HackerRank Certificate of Accomplishment in Frontend Developer (React), awarded to Muhammad Usama on June 3, 2025"
              width={836}
              height={619}
              sizes="(min-width: 1024px) 700px, (min-width: 768px) 65vw, 100vw"
              className={styles.certificateImage}
            />
            <span className={styles.previewHint}>View certificate <ArrowUpRight size={14} aria-hidden="true" /></span>
          </a>
          <div className={styles.registrationDetails}>
            <div className={styles.cardHeading}>
              <div>
                <p className={styles.issuer}>HackerRank</p>
                <h3 className={styles.title}>Frontend Developer (React)</h3>
              </div>
              <Badge variant="secondary" className={styles.credentialPill}><ShieldCheck aria-hidden="true" /> Certified</Badge>
            </div>
            <p className={styles.description}>Frontend development with React, CSS, and JavaScript.</p>
            <dl className={styles.registrationMeta}>
              <div>
                <dt>Earned on</dt>
                <dd><time dateTime="2025-06-03">3 Jun 2025</time></dd>
              </div>
              <div>
                <dt>Credential ID</dt>
                <dd>34855D16681C</dd>
              </div>
            </dl>
            <div className={styles.cardFooter}>
              <div className={styles.skillTags} aria-label="Certified skills">
                {["React", "CSS", "JavaScript"].map((skill) => <Badge key={skill} variant="outline">{skill}</Badge>)}
              </div>
              <Button asChild variant="outline" className={`rounded-xl ${styles.credentialButton}`}>
                <a href="https://www.hackerrank.com/certificates/34855d16681c" target="_blank" rel="noopener noreferrer"><FileText aria-hidden="true" /> View credential <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
