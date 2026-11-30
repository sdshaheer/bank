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

export interface ImplementationScheduleItem {
  env: string;
  status: "Completed" | "Planned" | string;
  date?: string;
  isCompleted?: boolean;
}

export interface MaintenanceWindowItem {
  env: string;
  startTime: string;
  endTime: string;
}

export interface OlympusPlatformNotificationProps {
  headerTitle?: string;
  quickSummaryWhat?: string;
  quickSummaryWhen?: string;
  quickSummaryImpact?: string;
  quickSummaryAction?: string;
  salutation?: string;
  introText?: string;
  whyHeading?: string;
  whyText?: string;
  whenHeading?: string;
  whenText?: string;
  implementationSchedule?: ImplementationScheduleItem[];
  maintenanceWindows?: MaintenanceWindowItem[];
  scheduleTimezoneNote?: string;
  impactHeading?: string;
  impactIntro?: string;
  impactBulletTitle?: string;
  impactBulletText?: string;
  actionHeading?: string;
  actionLead?: string;
  actionText?: string;
  downtimeHeading?: string;
  downtimeText?: string;
  supportHeading?: string;
  supportText?: string;
  supportButtonText?: string;
  supportButtonHref?: string;
  closingText?: string;
  footerTaglineLeft?: string;
  footerTaglineRight?: string;
}

export const OlympusPlatformNotificationEmail: React.FC<OlympusPlatformNotificationProps> = ({
  headerTitle = "Olympus Platform Notification",
  quickSummaryWhat = "ZooKeeper SSL/TLS enablement for Confluent Kafka platform v7.6.2.",
  quickSummaryWhen = "Prod NY on 26 Apr 2026 and Prod NJ on 03 May 2026. DEV and UAT are complete.",
  quickSummaryImpact = "A full service outage is expected during the maintenance window. The service will be unavailable.",
  quickSummaryAction = "None required. This is an internal platform change. No client-side changes are necessary.",
  salutation = "Dear Users,",
  introText = "This notification provides details about the upcoming enablement of SSL/TLS encryption for ZooKeeper within our Confluent Kafka v7.6.2 platform.",
  whyHeading = "Why is this happening?",
  whyText = "This is a mandatory security enhancement to encrypt all communication between Kafka brokers and ZooKeeper. This activity ensures our platform adheres to Citi's security standards for data-in-transit encryption.",
  whenHeading = "When is this happening?",
  whenText = "The maintenance will be performed during the standard Greenzone windows detailed below.",
  implementationSchedule = [
    { env: "DEV", status: "Completed", isCompleted: true },
    { env: "UAT", status: "Completed", isCompleted: true },
    { env: "Prod NJ", date: "03 MAY 2026", status: "Planned", isCompleted: false },
    { env: "Prod NY", date: "26 APR 2026", status: "Planned", isCompleted: false },
  ],
  maintenanceWindows = [
    { env: "Dev", startTime: "TUE 06:00 p.m.", endTime: "WED 02:00 a.m." },
    { env: "UAT", startTime: "FRI 06:00 p.m.", endTime: "SAT 02:00 a.m." },
    { env: "Prod NJ", startTime: "SAT 10:00 p.m.", endTime: "SUN 05:00 a.m." },
    { env: "Prod NY", startTime: "SUN 05:00 a.m.", endTime: "SUN 01:00 p.m." },
  ],
  scheduleTimezoneNote = "* All schedules are in New York time (ET).",
  impactHeading = "Impact and Associated Risks",
  impactIntro = "The change requires a full shutdown of the Kafka service to reconfigure and restart all components with SSL/TLS enabled.",
  impactBulletTitle = "Service Unavailability",
  impactBulletText = "The Confluent Kafka service will be completely unavailable for the duration of the maintenance window. Client applications will be unable to produce or consume messages during this time.",
  actionHeading = "Action Required",
  actionLead = "No action is required from application teams.",
  actionText = "This is an internal change to the platform's infrastructure affecting only the communication between ZooKeeper and Kafka brokers. Client applications are not impacted and do not require any changes. We advise you to monitor your application's performance and connectivity after the scheduled maintenance.",
  downtimeHeading = "Downtime",
  downtimeText = "A complete service outage is expected during the specified Greenzone schedule. Services will be shut down to perform the security enhancement. Please ensure your applications can handle this planned downtime and can gracefully reconnect once the service is restored.",
  supportHeading = "Support and Contact",
  supportText = "Should you have any questions or observe any issues with your applications, please contact our support team.",
  supportButtonText = "Contact Support",
  supportButtonHref = "mailto:support@citi.com",
  closingText = "Thank you for your cooperation.",
  footerTaglineLeft = "A Mission of Enabling Growth & Economic Progress",
  footerTaglineRight = "Transforming Citi",
}) => {
  return (
    <Tailwind>
      <Html>
        <Head>
          <style>{`
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              margin: 0;
              padding: 0;
              background-color: #f1f5f9;
            }
          `}</style>
        </Head>
        <Preview>{headerTitle}</Preview>
        <Body className="bg-slate-100 py-6 px-2">
          <Container className="bg-white border border-solid border-slate-200 rounded-md max-w-2xl mx-auto shadow-sm overflow-hidden">
            
            {/* Header Title */}
            <Section className="pt-6 px-6 pb-2 text-center">
              <h1 className="text-blue-600 text-2xl font-bold tracking-tight m-0 mb-4 text-center">
                {headerTitle}
              </h1>
            </Section>

            {/* Quick Summary Callout Box */}
            <Section className="px-6 mb-5">
              <div className="bg-amber-50/80 border-l-4 border-solid border-amber-500 p-4 rounded-r-md">
                <div className="text-amber-800 font-bold text-base mb-2.5">
                  Quick Summary
                </div>
                <ul className="m-0 pl-5 text-slate-800 text-xs leading-relaxed space-y-2">
                  <li className="mb-1.5">
                    <strong>What:</strong> {quickSummaryWhat}
                  </li>
                  <li className="mb-1.5">
                    <strong>When:</strong> {quickSummaryWhen}
                  </li>
                  <li className="mb-1.5">
                    <strong>Impact:</strong> <strong className="text-slate-900">A full service outage</strong> is expected during the maintenance window. The service will be unavailable.
                  </li>
                  <li>
                    <strong>Action:</strong> <strong className="text-slate-900">None required.</strong> This is an internal platform change. No client-side changes are necessary.
                  </li>
                </ul>
              </div>
            </Section>

            {/* Dear Users & Intro */}
            <Section className="px-6 mb-4">
              <Text className="text-slate-800 text-xs font-semibold m-0 mb-2">
                {salutation}
              </Text>
              <Text className="text-slate-700 text-xs leading-relaxed m-0 mb-4">
                {introText}
              </Text>
              <div className="border-t border-solid border-slate-200 my-4" />
            </Section>

            {/* Why is this happening? */}
            <Section className="px-6 mb-4">
              <h2 className="text-blue-600 text-sm font-bold m-0 mb-2">
                {whyHeading}
              </h2>
              <Text className="text-slate-700 text-xs leading-relaxed m-0 mb-4">
                {whyText}
              </Text>
              <div className="border-t border-solid border-slate-200 my-4" />
            </Section>

            {/* When is this happening? */}
            <Section className="px-6 mb-4">
              <h2 className="text-blue-600 text-sm font-bold m-0 mb-2">
                {whenHeading}
              </h2>
              <Text className="text-slate-700 text-xs leading-relaxed m-0 mb-3">
                {whenText}
              </Text>

              {/* Implementation Schedule Table */}
              <div className="mb-4">
                <div className="text-slate-900 font-bold text-xs mb-2">
                  Implementation schedule
                </div>
                <table className="w-full border-collapse border border-solid border-slate-200 text-center">
                  <thead>
                    <tr className="bg-blue-600 text-white font-bold text-xs">
                      {implementationSchedule.map((item, idx) => (
                        <th key={idx} className="py-2 px-3 border border-solid border-blue-500">
                          {item.env}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white">
                      {implementationSchedule.map((item, idx) => (
                        <td key={idx} className="py-3 px-2 border border-solid border-slate-200 text-xs align-middle">
                          {item.isCompleted ? (
                            <span className="text-green-600 font-bold">{item.status}</span>
                          ) : (
                            <div>
                              {item.date && (
                                <div className="text-slate-800 font-medium mb-0.5">{item.date}</div>
                              )}
                              <span className="text-orange-500 font-bold">{item.status}</span>
                            </div>
                          )}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Standard Maintenance Windows Table */}
              <div className="mb-2">
                <div className="text-slate-900 font-bold text-xs mb-2">
                  Standard Maintenance Windows (Greenzone Schedule)
                </div>
                <table className="w-full border-collapse border border-solid border-slate-200 text-center">
                  <thead>
                    <tr className="bg-blue-600 text-white font-bold text-xs">
                      {maintenanceWindows.map((item, idx) => (
                        <th key={idx} className="py-2 px-3 border border-solid border-blue-500">
                          {item.env}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white">
                      {maintenanceWindows.map((item, idx) => (
                        <td key={idx} className="py-2.5 px-2 border border-solid border-slate-200 text-[11px] leading-tight text-slate-800 align-middle">
                          <div>{item.startTime}</div>
                          <div className="text-slate-400 my-0.5">↓</div>
                          <div>{item.endTime}</div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
                <div className="text-center text-[10px] italic text-slate-500 mt-1.5">
                  {scheduleTimezoneNote}
                </div>
              </div>
            </Section>

            {/* Impact and Associated Risks Card */}
            <Section className="px-6 mb-4">
              <div className="bg-red-50/70 border-l-4 border-solid border-red-600 p-4 rounded-r-md">
                <div className="text-red-700 font-bold text-sm mb-2">
                  {impactHeading}
                </div>
                <Text className="text-slate-800 text-xs leading-relaxed m-0 mb-2">
                  {impactIntro}
                </Text>
                <ul className="m-0 pl-5 text-slate-800 text-xs leading-relaxed">
                  <li>
                    <strong>{impactBulletTitle}:</strong> {impactBulletText}
                  </li>
                </ul>
              </div>
            </Section>

            {/* Action Required Card */}
            <Section className="px-6 mb-4">
              <div className="bg-blue-50/70 border-l-4 border-solid border-blue-600 p-4 rounded-r-md">
                <div className="text-blue-700 font-bold text-sm mb-1.5">
                  {actionHeading}
                </div>
                <div className="text-slate-900 font-bold text-xs mb-1.5">
                  {actionLead}
                </div>
                <Text className="text-slate-700 text-xs leading-relaxed m-0">
                  {actionText}
                </Text>
              </div>
            </Section>

            {/* Downtime Section */}
            <Section className="px-6 mb-4">
              <h2 className="text-blue-600 text-sm font-bold m-0 mb-2">
                {downtimeHeading}
              </h2>
              <Text className="text-slate-700 text-xs leading-relaxed m-0">
                <strong className="text-slate-900">A complete service outage</strong> is expected during the specified Greenzone schedule. Services will be shut down to perform the security enhancement. Please ensure your applications can handle this planned downtime and can gracefully reconnect once the service is restored.
              </Text>
            </Section>

            {/* Support and Contact Section */}
            <Section className="px-6 mb-5">
              <h2 className="text-blue-600 text-sm font-bold m-0 mb-2">
                {supportHeading}
              </h2>
              <Text className="text-slate-700 text-xs leading-relaxed m-0 mb-3">
                {supportText}
              </Text>

              <div className="my-2.5">
                <Button
                  href={supportButtonHref}
                  className="bg-blue-600 text-white font-bold text-xs py-2 px-5 rounded text-center inline-block cursor-pointer shadow-sm hover:bg-blue-700"
                >
                  {supportButtonText}
                </Button>
              </div>

              <Text className="text-slate-700 text-xs leading-normal m-0 mt-3">
                {closingText}
              </Text>
            </Section>

            {/* Citi Footer Banner */}
            <Section className="bg-slate-900 text-white py-4 px-6">
              <Row>
                <Column className="w-24 text-left align-middle">
                  <span className="text-white text-2xl font-bold tracking-tight">
                    c<span className="text-rose-600">i</span>ti
                  </span>
                </Column>
                <Column className="text-right align-middle">
                  <Text className="text-slate-300 text-[11px] m-0">
                    {footerTaglineLeft} | <span className="text-sky-400 font-semibold">{footerTaglineRight}</span>
                  </Text>
                </Column>
              </Row>
            </Section>

          </Container>
        </Body>
      </Html>
    </Tailwind>
  );
};

export default OlympusPlatformNotificationEmail;
