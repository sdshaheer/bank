import * as React from "react";
import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Row,
  Column,
  Text,
  Button,
  Tailwind,
} from "@react-email/components";

export interface EnvironmentStatusItem {
  name: string;
  date: string;
  status: "Completed" | "Planned" | "Tentative" | "In Progress";
  icon?: "check" | "question" | "clock" | "none";
}

export interface MaintenanceWindowItem {
  environment: string;
  window: string;
  isCompleted?: boolean;
}

export interface OlympusUpgradeNotificationProps {
  platformName?: string;
  notificationType?: string;
  headerTag?: string;
  title?: string;
  fromVersion?: string;
  toVersion?: string;
  description?: string;
  actionBadge?: string;
  upgradeType?: string;
  actionNeeded?: string;
  environmentStatuses?: EnvironmentStatusItem[];
  scheduleFootnote?: string;
  introParagraph?: string;
  upgradeDetails?: string;
  maintenanceWindows?: MaintenanceWindowItem[];
  maintenanceFootnote?: string;
  impactAlertText?: string;
  postUpgradeNotes?: string;
  userActionTitle?: string;
  userActionBullets?: string[];
  supportContactAlias?: string;
  supportContactEmail?: string;
  engineeringContactAlias?: string;
  engineeringContactEmail?: string;
  bccNote?: string;
  confidentialityNote?: string;
  taglineLeft?: string;
  taglineRight?: string;
}

interface SectionHeaderProps {
  number: number;
  title: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ number, title }) => (
  <table className="w-full mb-2.5 border-collapse">
    <tbody>
      <tr>
        <td className="align-middle w-7 pr-2">
          <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold leading-6 text-center">
            {number}
          </div>
        </td>
        <td className="align-middle whitespace-nowrap">
          <span className="text-blue-600 font-extrabold text-xs tracking-wide uppercase">
            {title}
          </span>
        </td>
        <td className="align-middle w-full pl-3">
          <div className="h-px bg-slate-200 w-full" />
        </td>
      </tr>
    </tbody>
  </table>
);

export const OlympusUpgradeNotificationEmail = ({
  platformName = "Nurarec",
  notificationType = "Nurarec Platform Notification",
  headerTag = "PLANNED PLATFORM UPGRADE - NURAREC UI",
  title = "Nurarec UI Platform Upgrade",
  fromVersion = "v16.2.1",
  toVersion = "v21.2.19",
  description = "Standard platform lifecycle management upgrade for the Nurarec UI, keeping the platform on a currently supported, Citi-approved version aligned with Angular 21.2.19 and the ICG Design System (ICG DS).",
  actionBadge = "NO ACTION REQUIRED",
  upgradeType = "Full Outage",
  actionNeeded = "No Action Needed",
  environmentStatuses = [
    { name: "DEV", date: "15 Sep 2026", status: "Completed", icon: "check" },
    { name: "UAT", date: "30 Sep 2026", status: "Planned" },
    { name: "Prod NJ", date: "To Be Decided", status: "Tentative", icon: "question" },
    { name: "Prod NY", date: "To Be Decided", status: "Tentative", icon: "question" },
  ],
  scheduleFootnote = "* All schedules are in New York time (ET). Production dates for NJ and NY are to be decided and will be communicated once confirmed.",
  introParagraph = "This notification provides details about the upcoming upgrade of our Nurarec UI platform from version v16.2.1 to v21.2.19 across all environments. This is a standard platform lifecycle management activity to ensure our services remain on a currently supported, Citi-approved version. This upgrade will provide access to the latest features, security patches, and performance improvements available in Angular 21.2.19 and the ICG Design System (ICG DS).",
  upgradeDetails = "The Nurarec team will upgrade the Nurarec UI platform from version v16.2.1 to v21.2.19 across all environments, ensuring the application remains secure, supported, and visually aligned with current Citi enterprise design standards.",
  maintenanceWindows = [
    { environment: "DEV", window: "Tue 06:00 PM → Wed 02:00 AM (Completed)", isCompleted: true },
    { environment: "UAT", window: "Wed 01:00 AM → Wed 03:00 AM — 30 Sep 2026", isCompleted: false },
    { environment: "Prod NJ", window: "Sat 10:00 PM → Sun 05:00 AM (date to be decided)", isCompleted: false },
    { environment: "Prod NY", window: "Sun 05:00 AM → Sun 01:00 PM (date to be decided)", isCompleted: false },
  ],
  maintenanceFootnote = "* All schedules are in New York time (ET). Production NJ and NY dates will be confirmed and communicated in a follow-up notification.",
  impactAlertText = "A complete service outage is expected during the specified maintenance window. The Nurarec UI will be shut down to perform the upgrade and will be unavailable for the duration of the window. Please plan around this downtime and expect the service to be automatically restored once the upgrade is complete.",
  postUpgradeNotes = "Once the upgrade is complete, users may notice minor updates to the UI appearance, such as changes in color and font, in alignment with Citi design standards (ICG DS) — though not limited to these elements. Underlying functionality and workflows are not expected to change.",
  userActionTitle = "No action is required from users. The Nurarec platform team will manage this upgrade end-to-end. For your awareness, please keep the following in mind:",
  userActionBullets = [
    "Expect the Nurarec UI to be briefly unavailable during your environment's maintenance window (see Section 2 above).",
    "If the interface looks unchanged or displays incorrectly immediately after the upgrade, try a hard refresh or clearing your browser cache.",
    "Report any unexpected behaviour observed after the upgrade to Production Support (see Section 5 below).",
  ],
  supportContactAlias = "*ICG GLOBAL OLYMPUS Framework Prod Support",
  supportContactEmail = "mailto:olympus-framework-prod-support@citi.com",
  engineeringContactAlias = "*ICG GLOBAL OLYMPUS FRAMEWORK",
  engineeringContactEmail = "mailto:olympus-framework-core@citi.com",
  bccNote = "NuraRec users have been BCC'd to protect privacy and prevent unnecessary \"Reply All\" notifications.",
  confidentialityNote = "This is a system-generated Olympus Core Platform communication, intended for internal Citi distribution only.",
  taglineLeft = "A Mission of Enabling Growth & Economic Progress",
  taglineRight = "Transforming Citi",
}: OlympusUpgradeNotificationProps) => {
  return (
    <Tailwind>
      <Html lang="en">
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <style>{`
            @media only screen and (max-width: 680px) {
              .mobile-body { padding: 4px !important; }
              .mobile-container { width: 100% !important; max-width: 100% !important; border: none !important; }
              .mobile-header-pad { padding: 12px 14px !important; }
              .mobile-hero-pad { padding: 18px 14px !important; }
              .mobile-card-pad { padding: 12px 10px !important; }
              .mobile-section-pad { padding: 10px 14px !important; }
            }
          `}</style>
        </Head>
        <Preview>{`${title} (${fromVersion} → ${toVersion}) | Olympus Platform Notification`}</Preview>
        <Body className="mobile-body bg-slate-100 font-sans text-slate-800 text-sm m-0 p-5">
          <Container className="mobile-container w-full max-w-[720px] mx-auto bg-white border border-solid border-slate-300 shadow-sm">
            
            {/* Top Brand Header (Dark Navy) */}
            <Section className="bg-slate-900 text-white py-3.5 px-6 mobile-header-pad">
              <Row>
                <Column className="text-left align-middle">
                  <table className="inline-table align-middle border-collapse">
                    <tbody>
                      <tr>
                        <td className="align-middle pr-2.5">
                          <div className="w-8 h-8 rounded-full bg-rose-900 border border-solid border-rose-700 text-center leading-8 inline-block">
                            <span className="text-white text-base font-bold">⛰</span>
                          </div>
                        </td>
                        <td className="align-middle">
                          <span className="text-white font-extrabold text-lg tracking-wide">
                            Olympus
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </Column>
                <Column className="text-right align-middle">
                  <Text className="text-slate-300 text-sm font-semibold m-0">
                    {notificationType}
                  </Text>
                </Column>
              </Row>
            </Section>

            {/* Hero Banner (Royal Blue) */}
            <Section className="bg-blue-600 text-white py-6 px-7 mobile-hero-pad">
              <div className="text-blue-200 font-bold text-xs tracking-widest uppercase mb-2">
                {headerTag}
              </div>
              <h1 className="text-white font-extrabold text-2xl leading-tight m-0 mb-1.5">
                {title}
              </h1>
              <div className="text-white font-bold text-lg tracking-wide mb-3">
                {fromVersion} <span className="mx-1">→</span> {toVersion}
              </div>
              <Text className="text-blue-100 text-xs leading-relaxed m-0 max-w-2xl">
                {description}
              </Text>

              {/* Action Badge */}
              <div className="mt-4">
                <span className="inline-block border border-solid border-white/80 text-white font-bold text-[10px] tracking-widest uppercase py-1 px-3 rounded bg-white/10">
                  {actionBadge}
                </span>
              </div>
            </Section>

            {/* 4 Summary Metrics (Unboxed) */}
            <Section className="px-6 pt-5 pb-3 bg-white mobile-section-pad">
              <table className="w-full border-collapse">
                <tbody>
                  <tr>
                    <td className="w-1/4 align-top text-left pr-1.5">
                      <div className="text-slate-500 text-[10px] font-bold tracking-wider uppercase mb-1">
                        FROM VERSION
                      </div>
                      <div className="text-slate-900 text-sm font-extrabold">
                        {fromVersion}
                      </div>
                    </td>
                    <td className="w-1/4 align-top text-left pr-1.5">
                      <div className="text-slate-500 text-[10px] font-bold tracking-wider uppercase mb-1">
                        TO VERSION
                      </div>
                      <div className="text-slate-900 text-sm font-extrabold">
                        {toVersion}
                      </div>
                    </td>
                    <td className="w-1/4 align-top text-left pr-1.5">
                      <div className="text-slate-500 text-[10px] font-bold tracking-wider uppercase mb-1">
                        UPGRADE TYPE
                      </div>
                      <div className="text-slate-900 text-sm font-extrabold">
                        {upgradeType}
                      </div>
                    </td>
                    <td className="w-1/4 align-top text-left">
                      <div className="text-slate-500 text-[10px] font-bold tracking-wider uppercase mb-1">
                        ACTION
                      </div>
                      <div className="text-green-700 text-sm font-extrabold">
                        {actionNeeded}
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Section>

            {/* Environment Status Card (Single Box) */}
            <Section className="px-6 pb-3.5 bg-white mobile-section-pad">
              <div className="border border-solid border-slate-300 rounded p-4 bg-slate-50/50 mobile-card-pad">
                <div className="text-slate-500 text-[10px] font-bold tracking-wider uppercase mb-3.5">
                  ENVIRONMENT STATUS
                </div>

                {/* Horizontal Pipeline */}
                <table className="w-full border-collapse table-fixed">
                  <tbody>
                    <tr>
                      {environmentStatuses.map((item, idx) => {
                        const isCompleted = item.status === "Completed";
                        const isPlanned = item.status === "Planned";

                        const pillClass = isCompleted
                          ? "bg-green-700"
                          : isPlanned
                          ? "bg-blue-600"
                          : "bg-slate-500";

                        const indicatorClass = isCompleted
                          ? "bg-green-700"
                          : isPlanned
                          ? "bg-blue-600"
                          : "bg-slate-400";

                        const indicatorSymbol = isCompleted
                          ? "✓"
                          : isPlanned
                          ? "—"
                          : "?";

                        return (
                          <td
                            key={idx}
                            className="align-top text-center px-1"
                            style={{ width: `${100 / environmentStatuses.length}%` }}
                          >
                            <div className="relative mb-2">
                              <div
                                className={`w-5 h-5 rounded ${indicatorClass} text-white text-xs font-bold leading-5 mx-auto text-center`}
                              >
                                {indicatorSymbol}
                              </div>
                            </div>

                            <div className="text-slate-900 text-xs font-bold">
                              {item.name}
                            </div>

                            <div className="text-slate-500 text-[10px] mt-0.5 mb-2">
                              {item.date}
                            </div>

                            <div>
                              <span
                                className={`inline-block ${pillClass} text-white font-bold text-[9.5px] px-2 py-0.5 rounded`}
                              >
                                {item.status}
                              </span>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>

                {/* Footnote under timeline */}
                <div className="mt-3.5 text-slate-500 text-[10px] italic">
                  {scheduleFootnote}
                </div>
              </div>
            </Section>

            {/* Intro Narrative */}
            <Section className="px-6 py-2 mobile-section-pad">
              <Text className="text-slate-700 text-sm leading-relaxed m-0">
                {introParagraph}
              </Text>
            </Section>

            {/* Section 1: Upgrade Details */}
            <Section className="px-6 pt-4 pb-2 mobile-section-pad">
              <SectionHeader number={1} title="UPGRADE DETAILS" />
              <Text className="text-slate-700 text-sm leading-relaxed m-0">
                {upgradeDetails}
              </Text>
            </Section>

            {/* Section 2: Maintenance Windows Schedule */}
            <Section className="px-6 pt-4 pb-2 mobile-section-pad">
              <SectionHeader number={2} title="MAINTENANCE WINDOWS SCHEDULE" />
              <Text className="text-slate-700 text-sm leading-relaxed m-0 mb-2.5">
                The maintenance will be performed during the windows detailed below.
              </Text>

              {/* Maintenance Table */}
              <div className="border border-solid border-slate-300 rounded overflow-hidden">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="text-left font-bold text-[11px] py-2 px-3 uppercase tracking-wider w-[28%]">
                        ENVIRONMENT
                      </th>
                      <th className="text-left font-bold text-[11px] py-2 px-3 uppercase tracking-wider">
                        MAINTENANCE WINDOW (ET)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {maintenanceWindows.map((row, idx) => {
                      const isEven = idx % 2 === 0;
                      return (
                        <tr
                          key={idx}
                          className={`${isEven ? "bg-white" : "bg-slate-50"} border-t border-solid border-slate-200`}
                        >
                          <td className="py-2 px-3 font-bold text-xs text-slate-900 align-middle">
                            {row.environment}
                          </td>
                          <td className="py-2 px-3 text-xs text-slate-700 align-middle">
                            {row.isCompleted ? (
                              <span>
                                {row.window.replace("(Completed)", "")}
                                <strong className="text-green-700 font-bold">(Completed)</strong>
                              </span>
                            ) : (
                              row.window
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Footnote under table */}
              <div className="mt-2 text-slate-500 text-[10px] italic">
                {maintenanceFootnote}
              </div>
            </Section>

            {/* Section 3: Impact & Associated Risks */}
            <Section className="px-6 pt-4 pb-2 mobile-section-pad">
              <SectionHeader number={3} title="IMPACT & ASSOCIATED RISKS" />

              {/* Warning Alert Box */}
              <div className="border border-solid border-amber-300 bg-amber-50 rounded p-3 px-4 mb-3">
                <table className="w-full border-collapse">
                  <tbody>
                    <tr>
                      <td className="align-top w-6 pr-2">
                        <span className="text-base">⚠️</span>
                      </td>
                      <td className="align-top">
                        <Text className="text-amber-900 text-xs leading-relaxed m-0">
                          {impactAlertText}
                        </Text>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Text className="text-slate-700 text-sm leading-relaxed m-0">
                {postUpgradeNotes}
              </Text>
            </Section>

            {/* Section 4: Action Required */}
            <Section className="px-6 pt-4 pb-2 mobile-section-pad">
              <SectionHeader number={4} title="ACTION REQUIRED: NO ACTION FROM USERS" />

              {/* Success Info Box */}
              <div className="border border-solid border-green-300 bg-green-50 rounded p-3.5 px-4">
                <table className="w-full border-collapse">
                  <tbody>
                    <tr>
                      <td className="align-top w-6 pr-2.5">
                        <div className="w-5 h-5 rounded bg-green-700 text-white text-xs font-bold leading-5 text-center">
                          ✓
                        </div>
                      </td>
                      <td className="align-top">
                        <div className="text-green-900 font-bold text-xs leading-snug mb-2">
                          {userActionTitle}
                        </div>
                        <ul className="m-0 pl-4 text-green-800 text-xs leading-relaxed">
                          {userActionBullets.map((bullet, idx) => (
                            <li key={idx} className="mb-1.5 last:mb-0">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Section>

            {/* Section 5: Contact Production Support */}
            <Section className="px-6 pt-4 pb-4 mobile-section-pad">
              <SectionHeader number={5} title="CONTACT PRODUCTION SUPPORT" />

              <Text className="text-slate-700 text-sm leading-relaxed m-0 mb-3.5">
                If you observe any issues with the {platformName} UI during or after the maintenance window, or have questions specific to this upgrade, please contact Production Support at{" "}
                <a
                  href={supportContactEmail}
                  className="text-blue-600 font-bold underline"
                >
                  {supportContactAlias}
                </a>.
              </Text>

              {/* Call to Action Button */}
              <div className="my-3.5">
                <Button
                  href={supportContactEmail}
                  className="bg-blue-600 text-white font-bold text-xs py-2.5 px-5 rounded text-center inline-block cursor-pointer"
                >
                  Contact Production Support
                </Button>
              </div>

              <Text className="text-slate-600 text-xs leading-normal m-0 mt-3">
                Thank you for your patience while we complete this routine platform maintenance.
              </Text>
            </Section>

            {/* Bottom Footer (Dark Navy) */}
            <Section className="bg-slate-900 text-white p-5 px-6 mt-4 mobile-header-pad">
              <div className="mb-3">
                <div className="text-white font-bold text-sm mb-1.5">
                  Have questions, suggestions, or need clarification?
                </div>
                <Text className="text-slate-300 text-xs leading-relaxed m-0 mb-2">
                  Contact the Olympus Core Engineering team at{" "}
                  <a
                    href={engineeringContactEmail}
                    className="text-blue-400 font-bold underline"
                  >
                    {engineeringContactAlias}
                  </a>{" "}
                  for general enquiries, or the Production Support alias above for issues specific to this upgrade.
                </Text>
                <Text className="text-slate-400 text-[10px] leading-normal m-0 mb-1">
                  {bccNote}
                </Text>
                <Text className="text-slate-400 text-[10px] leading-normal m-0">
                  {confidentialityNote}
                </Text>
              </div>

              {/* Citi Branding & Mission Line */}
              <div className="pt-3.5 mt-3.5 border-t border-solid border-slate-800">
                <Row>
                  <Column className="w-24 text-left align-middle">
                    <span className="text-white text-xl font-bold tracking-tight">
                      c<span className="text-rose-600">i</span>ti
                    </span>
                  </Column>
                  <Column className="text-right align-middle">
                    <Text className="text-slate-400 text-[10px] m-0">
                      {taglineLeft} | <span className="text-sky-400 font-bold">{taglineRight}</span>
                    </Text>
                  </Column>
                </Row>
              </div>
            </Section>

          </Container>
        </Body>
      </Html>
    </Tailwind>
  );
};

export default OlympusUpgradeNotificationEmail;
