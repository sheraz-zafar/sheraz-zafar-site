import { CaseSection, EvidenceCase, Points, RelatedCases, evidenceCaseMetadata } from '../_shared/evidence-case';

const meta = {
  slug: 'wildlife-detection',
  title: 'Single-Camera Wildlife Detection & Event Processing',
  description: 'How Sheraz Zafar built a computer-vision prototype that turns camera detections into reviewable events, using YOLO, FastAPI, Next.js, SQLite and Docker.',
  about: ['Computer vision', 'RTSPS', 'FastAPI', 'Next.js', 'SQLite', 'Docker', 'Event processing'],
};
export const metadata = evidenceCaseMetadata(meta);

export default function WildlifeDetectionCaseStudy() {
  return <EvidenceCase meta={meta} status="Implemented prototype"
    lead="A detector that fires on every frame is not useful to a person. This system watches a camera stream, groups detections into events, records them, and puts them in a dashboard for review."
    role="I wrote the camera, detector, deduplication, recording, storage, notification, settings, API and dashboard components shown here."
    stack="YOLO, FastAPI, Next.js, SQLite, Docker"
    boundary="Production deployment is not claimed, nor is any scale, detection accuracy or commercial result.">
    <CaseSection title="Turn detections into something a person can review">
      <p>Frame-level predictions are not yet an operational event. The implementation connects a camera source to a bounded pipeline that can persist an event, produce a clip, store metadata and notify a reviewer.</p>
    </CaseSection>
    <CaseSection title="How the pipeline is separated" wide>
      <figure>
        <div className="overflow-x-auto" tabIndex={0}><img src="/assets/wildlife-detection-architecture.svg" width="1200" height="420" className="h-auto w-full min-w-[44rem]" alt="Wildlife detection architecture from camera stream through detection, event persistence, recording, storage, notification and dashboard" /></div>
        <figcaption className="text-muted-foreground mt-4 text-sm">Technical components and data movement, without private implementation details.</figcaption>
      </figure>
    </CaseSection>
    <CaseSection title="Decisions that keep failure visible">
      <Points items={[
        { title: 'Reconnect instead of treating a dropped stream as the end', body: 'The camera service carries connection and health behavior so the pipeline can distinguish source availability from detector or storage failures.' },
        { title: 'Deduplicate detections before producing review artifacts', body: 'Event deduplication prevents repeated frame-level observations from becoming an uncontrolled stream of duplicate events.' },
        { title: 'Save metadata and clips, then notify a person', body: 'Recording, storage and email providers turn a detection into an artifact that can be reviewed later. No accuracy or response-time benchmark is claimed.' },
      ]} />
    </CaseSection>
    <CaseSection title="What exists and what doesn’t">
      <Points items={[
        { title: 'Implemented', body: 'Single-camera RTSPS connection, YOLO adapter, filtering, deduplication, recording, SQLite metadata, Google Drive storage, email notification, FastAPI routes, Next.js dashboard and Docker Compose packaging.' },
        { title: 'Not implemented', body: 'PTZ control, tracking, multi-camera operation, authentication, tenancy, billing, analytics and mobile apps.' },
        { title: 'Not independently verified', body: 'There is no deployment record, uptime figure, detection-accuracy metric or scale claim. Repository history records the implementation, but it does not prove production use.' },
      ]} />
    </CaseSection>
    <RelatedCases current={meta.slug} service="/services/ai-integration/" serviceName="AI integration and retrieval" />
  </EvidenceCase>;
}
