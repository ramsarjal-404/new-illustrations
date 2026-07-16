// ============================================================================
// Lepidus Blank State Illustration Library — CATALOG (130 illustrations)
// Each entry maps a blank-state use case to a distinct central metaphor,
// composed from the shared vector primitive system in primitives.mjs.
// ============================================================================
import * as P from './primitives.mjs';

const { g, checkBadge, noRing, dashedRegion, listRows } = P;
const CX = 512, CY = 392;
const at = (x, y, s, inner) => P.g(x, y, s, inner);
// main object, centred. MAIN_SCALE nudges every central metaphor a bit larger
// now that the backdrop circle has been removed.
const MAIN_SCALE = 1.18;
const M = (s, inner, dy = 0) => at(CX, CY + dy, s * MAIN_SCALE, inner);
// small accent, lower-right
const acc = (inner, x = 610, y = 470, s = 1) => at(x, y, s, inner);
const check = (x = 624, y = 300, s = 1.25) => checkBadge(x, y, s);

// helper: category -> filterable state type
export const STATE_TYPES = ['empty', 'error', 'security', 'identity', 'compliance', 'reports', 'workflow'];

export const CATALOG = [
  // ===================== A. GENERAL EMPTY STATES =====================
  { id:'no-data', title:'No Data', category:'General', type:'empty',
    tags:['data','empty','placeholder','dashboard'],
    desc:'Use when a view has no data to display yet.',
    use:['Empty tables and lists','First-run dashboards','Filtered views with zero rows'],
    build:()=> M(1.35, P.browserWindow(300,224, `${listRows(-108,-40,150,3)}${dashedRegion(-120,-64,244,20,8)}`)) + acc(P.magnifier(dashedRegion(-20,-20,40,40,8)),640,486,0.9) },

  { id:'no-results', title:'No Results', category:'General', type:'empty',
    tags:['results','search','empty','none'],
    desc:'Use when an action or query returns nothing.',
    use:['Search returning zero matches','Query builders','Report runs with no output'],
    build:()=> M(1.7, P.magnifier(dashedRegion(-22,-22,44,44,10))) },

  { id:'no-search-results', title:'No Search Results', category:'General', type:'empty',
    tags:['search','query','results','empty'],
    desc:'Use when a search term matches no records.',
    use:['Global search','Table filters','Catalog lookups'],
    build:()=> M(1.35, P.browserWindow(300,224, `${P.rrect(-120,-70,244,26,13,'url(#gInner)')}${P.circle(96,-57,7,'none','stroke="'+P.C.stroke+'" stroke-width="3"')}${listRows(-108,-6,150,3)}`)) + acc(P.magnifier(dashedRegion(-20,-20,40,40,8)),648,492,0.86) },

  { id:'no-records-found', title:'No Records Found', category:'General', type:'empty',
    tags:['records','rows','empty','database'],
    desc:'Use when no records exist for the current scope.',
    use:['CRM record lists','Audit record views','Directory queries'],
    build:()=> M(1.25, P.docStack()) + acc(P.magnifier(),628,500,0.82) },

  { id:'no-items', title:'No Items', category:'General', type:'empty',
    tags:['items','list','empty','box'],
    desc:'Use when a collection or list has no items.',
    use:['Empty carts and collections','Inventory lists','Saved item views'],
    build:()=> M(1.45, P.boxOpen()) },

  { id:'empty-folder', title:'Empty Folder', category:'General', type:'empty',
    tags:['folder','files','empty','storage'],
    desc:'Use when a folder contains no files.',
    use:['File browsers','Document repositories','Storage locations'],
    build:()=> M(1.5, P.folder(true)) + at(CX, CY-30, 1, dashedRegion(-70,-24,140,54,12)) },

  { id:'empty-dashboard', title:'Empty Dashboard', category:'General', type:'empty',
    tags:['dashboard','widgets','empty','overview'],
    desc:'Use for a dashboard with no configured widgets.',
    use:['New dashboard setup','Home overview screens','Workspace landing'],
    build:()=> M(1.35, P.browserWindow(300,224, `${dashedRegion(-124,-64,120,60,10)}${dashedRegion(8,-64,120,60,10)}${dashedRegion(-124,4,252,52,10)}`)) },

  { id:'empty-state-generic', title:'Empty State', category:'General', type:'empty',
    tags:['empty','generic','placeholder','blank'],
    desc:'A neutral, all-purpose empty state.',
    use:['Any blank surface','Reusable fallback','Undefined content areas'],
    build:()=> M(1.4, P.card(300,210) + at(0,-6,1, dashedRegion(-110,-70,220,140,16))) },

  { id:'no-content-yet', title:'No Content Yet', category:'General', type:'empty',
    tags:['content','empty','new','getting-started'],
    desc:'Use before any content has been created.',
    use:['New pages','Draft spaces','Fresh workspaces'],
    build:()=> M(1.3, P.fileDoc(150,180,'url(#gPearl)') + at(0,-10,1, dashedRegion(-54,-56,108,120,12))) + acc(at(0,0,1,`${P.line(-14,0,14,0,P.C.decor,6)}${P.line(0,-14,0,14,P.C.decor,6)}`),628,300,1.2) },

  { id:'nothing-here-yet', title:'Nothing Here Yet', category:'General', type:'empty',
    tags:['empty','nothing','placeholder','new'],
    desc:'Use for a surface that is intentionally empty for now.',
    use:['Fresh modules','Placeholder panels','Coming-soon areas'],
    build:()=> M(1.4, P.tray()) + at(CX, CY-30, 1, dashedRegion(-56,-20,112,26,10)) },

  { id:'no-activity', title:'No Activity', category:'General', type:'empty',
    tags:['activity','feed','empty','events'],
    desc:'Use when there is no activity to show.',
    use:['Activity feeds','Event streams','User timelines'],
    build:()=> M(1.4, P.waveform(true)) },

  { id:'no-recent-activity', title:'No Recent Activity', category:'General', type:'empty',
    tags:['activity','recent','empty','time'],
    desc:'Use when nothing has happened recently.',
    use:['Recent-activity panels','Idle workspaces','Session summaries'],
    build:()=> M(1.15, P.clock(true), -6) + acc(at(0,0,1, listRows(-40,-20,84,3)), 600, 484, 1) },

  { id:'no-history', title:'No History', category:'General', type:'empty',
    tags:['history','log','empty','past'],
    desc:'Use when no historical records exist.',
    use:['Version history','Change logs','Browsing history'],
    build:()=> M(1.2, P.clock(true), -4) + acc(P.timeline(true), 596, 470, 0.72) },

  { id:'no-timeline-events', title:'No Timeline Events', category:'General', type:'empty',
    tags:['timeline','events','empty','sequence'],
    desc:'Use when a timeline has no events.',
    use:['Event timelines','Project histories','Incident timelines'],
    build:()=> M(1.6, P.timeline(true)) },

  { id:'no-notifications', title:'No Notifications', category:'General', type:'empty',
    tags:['notifications','bell','empty','inbox'],
    desc:'Use when the notification center is empty.',
    use:['Notification bell','Alert center','System messages'],
    build:()=> M(1.5, P.bell()) + check(628, 300, 1) },

  { id:'no-messages', title:'No Messages', category:'General', type:'empty',
    tags:['messages','inbox','empty','mail'],
    desc:'Use when there are no messages in the inbox.',
    use:['Inboxes','Chat threads','Message centers'],
    build:()=> M(1.45, P.envelope()) + at(CX, CY, 1, dashedRegion(-70,-30,140,60,10)) },

  { id:'no-attachments', title:'No Attachments', category:'General', type:'empty',
    tags:['attachments','files','empty','upload'],
    desc:'Use when a record has no attached files.',
    use:['Ticket attachments','Email attachments','Record files'],
    build:()=> M(1.25, P.fileDoc(150,180,'url(#gPearl)') + at(0,0,1, dashedRegion(-56,-58,112,124,12))) + acc(P.paperclip(), 636, 470, 0.9) },

  { id:'no-components', title:'No Components', category:'General', type:'empty',
    tags:['components','configure','empty','setup'],
    desc:'Use when no components are configured yet.',
    use:['Component libraries','Integration setup','Module configuration'],
    build:()=> M(1.35, P.browserWindow(300,224, at(0,-6,1, dashedRegion(-110,-70,220,140,16) + P.puzzle('none') ))) ,
    _note:'puzzle outline inside' },

  { id:'no-widgets', title:'No Widgets', category:'General', type:'empty',
    tags:['widgets','dashboard','empty','tiles'],
    desc:'Use when a dashboard has no widgets added.',
    use:['Widget boards','Customizable layouts','Home tiles'],
    build:()=> M(1.35, P.browserWindow(300,224, `${dashedRegion(-124,-64,80,140,10)}${dashedRegion(-36,-64,160,66,10)}${dashedRegion(-36,10,160,64,10)}`)) },

  { id:'no-templates', title:'No Templates', category:'General', type:'empty',
    tags:['templates','layouts','empty','presets'],
    desc:'Use when no templates are available.',
    use:['Template galleries','Document starters','Preset libraries'],
    build:()=> M(1.4, P.template(true)) },

  // ===================== B. ERROR / FAILURE STATES =====================
  { id:'page-error', title:'Page Error', category:'Error', type:'error',
    tags:['error','page','failure','broken'],
    desc:'Use when a page fails to render correctly.',
    use:['404 / 500 pages','Route errors','Failed views'],
    build:()=> M(1.3, P.browserWindow(300,224, at(0,0,1, P.warning().replace(/scale/,'scale')))) ,
    _o:1, buildFix:true },

  { id:'desktop-error', title:'Desktop Error', category:'Error', type:'error',
    tags:['error','desktop','failure','warning'],
    desc:'Use for a full application-level error.',
    use:['App crash screens','Fatal errors','Blocking failures'],
    build:()=> M(1.5, P.warning()) },

  { id:'something-went-wrong', title:'Something Went Wrong', category:'Error', type:'error',
    tags:['error','generic','failure','retry'],
    desc:'A generic recoverable error state.',
    use:['Retryable failures','Unexpected errors','Fallback screens'],
    build:()=> M(1.35, P.warning()) + acc(P.gear(38), 636, 476, 0.9) },

  { id:'failed-to-load-data', title:'Failed to Load Data', category:'Error', type:'error',
    tags:['error','load','data','failure'],
    desc:'Use when data could not be loaded.',
    use:['Failed fetches','Timeouts','Broken data sources'],
    build:()=> M(1.2, P.database(), -6) + acc(at(0,0,1, P.warning()), 616, 452, 0.42) },

  { id:'connection-problem', title:'Connection Problem', category:'Error', type:'error',
    tags:['connection','network','error','offline'],
    desc:'Use when a connection cannot be established.',
    use:['Network errors','Offline mode','Lost connections'],
    build:()=> M(1.6, P.connector(true)) },

  { id:'sync-failed', title:'Sync Failed', category:'Error', type:'error',
    tags:['sync','failed','error','refresh'],
    desc:'Use when synchronization fails.',
    use:['Failed syncs','Replication errors','Out-of-date data'],
    build:()=> M(1.4, P.syncArrows(true)) + acc(at(0,0,1,P.warning()), 636, 520, 0.34) },

  { id:'import-failed', title:'Import Failed', category:'Error', type:'error',
    tags:['import','failed','error','data'],
    desc:'Use when an import operation fails.',
    use:['Data imports','File imports','Bulk uploads'],
    build:()=> M(1.5, P.transferArrow(false)) + acc(at(0,0,1,P.warning()), 624, 452, 0.4) },

  { id:'export-failed', title:'Export Failed', category:'Error', type:'error',
    tags:['export','failed','error','download'],
    desc:'Use when an export operation fails.',
    use:['Report exports','Data downloads','File generation'],
    build:()=> M(1.5, P.transferArrow(true)) + acc(at(0,0,1,P.warning()), 624, 452, 0.4) },

  { id:'upload-failed', title:'Upload Failed', category:'Error', type:'error',
    tags:['upload','failed','error','cloud'],
    desc:'Use when a file upload fails.',
    use:['File uploads','Cloud sync','Media transfers'],
    build:()=> M(1.4, P.cloudObj()) + acc(P.transferArrow(true), 512, 500, 0.7) + acc(at(0,0,1,P.warning()), 636, 452, 0.4) },

  { id:'processing-failed', title:'Processing Failed', category:'Error', type:'error',
    tags:['processing','job','failed','error'],
    desc:'Use when a background job fails to process.',
    use:['Job runners','Pipelines','Batch processing'],
    build:()=> M(1.3, P.gear(60)) + acc(P.gear(38,'url(#gLav)'), 600, 470, 0.9) + acc(at(0,0,1,P.warning()), 648, 440, 0.38) },

  { id:'broken-integration', title:'Broken Integration', category:'Error', type:'error',
    tags:['integration','broken','error','connector'],
    desc:'Use when an integration is disconnected or broken.',
    use:['Third-party integrations','API connections','Plugin health'],
    build:()=> M(1.4, P.connector(true)) + acc(P.puzzle('url(#gLav)'), 600, 476, 0.6) },

  { id:'unreachable-source', title:'Unreachable Source', category:'Error', type:'error',
    tags:['source','unreachable','error','offline'],
    desc:'Use when a data source cannot be reached.',
    use:['Remote sources','Endpoints down','Blocked hosts'],
    build:()=> M(1.2, P.server()) + acc(noRing(0,0,0.9), 640, 456, 1) },

  { id:'server-unavailable', title:'Server Unavailable', category:'Error', type:'error',
    tags:['server','unavailable','error','downtime'],
    desc:'Use when a server is down or unavailable.',
    use:['Maintenance screens','Downtime','503 errors'],
    build:()=> M(1.3, P.server()) + acc(at(0,0,1,P.warning()), 636, 452, 0.42) },

  { id:'unsupported-configuration', title:'Unsupported Configuration', category:'Error', type:'error',
    tags:['configuration','unsupported','error','settings'],
    desc:'Use when the current configuration is not supported.',
    use:['Invalid settings','Compatibility errors','Setup validation'],
    build:()=> M(1.35, P.gear(60)) + acc(noRing(0,0,0.85), 632, 470, 1) },

  { id:'missing-dependency', title:'Missing Dependency', category:'Error', type:'error',
    tags:['dependency','missing','error','setup'],
    desc:'Use when a required dependency is missing.',
    use:['Missing packages','Prerequisite checks','Setup blockers'],
    build:()=> M(1.4, P.puzzle('url(#gLav)')) + at(CX+96, CY, 1, dashedRegion(-30,-30,60,60,14)) },

  // ===================== C. SEARCH / MONITORING STATES =====================
  { id:'no-monitored-items', title:'No Monitored Items', category:'Monitoring', type:'security',
    tags:['monitoring','watch','empty','items'],
    desc:'Use when nothing is being monitored yet.',
    use:['Monitoring lists','Watchlists','Observability setup'],
    build:()=> M(1.4, P.eyeScan(true)) + at(CX, CY+70, 1, dashedRegion(-70,-14,140,28,10)) },

  { id:'no-discovered-assets', title:'No Discovered Assets', category:'Monitoring', type:'security',
    tags:['discovery','assets','empty','scan'],
    desc:'Use when asset discovery found nothing.',
    use:['Asset discovery','Inventory scans','Attack-surface views'],
    build:()=> M(1.2, P.nodeGraph(false), -6) + acc(P.magnifier(), 636, 486, 0.82) },

  { id:'no-connected-sources', title:'No Connected Sources', category:'Monitoring', type:'security',
    tags:['sources','connected','empty','integration'],
    desc:'Use when no data sources are connected.',
    use:['Source connectors','Data onboarding','Integration hubs'],
    build:()=> M(1.4, P.connector(false)) + at(CX, CY+80, 1, dashedRegion(-90,-16,180,32,10)) },

  { id:'no-linked-systems', title:'No Linked Systems', category:'Monitoring', type:'security',
    tags:['linked','systems','empty','connections'],
    desc:'Use when no systems are linked.',
    use:['System links','Federation setup','Cross-system mapping'],
    build:()=> M(1.5, P.chain(false)) + acc(P.nodeGraph(false), 512, 512, 0.55) },

  { id:'nothing-matched-filter', title:'Nothing Matched the Filter', category:'Monitoring', type:'security',
    tags:['filter','none','empty','query'],
    desc:'Use when the active filter matches nothing.',
    use:['Filtered lists','Advanced filters','Segmented views'],
    build:()=> M(1.5, P.funnel(true)) + check(624, 312, 1.05) },

  { id:'no-anomalies-found', title:'No Anomalies Found', category:'Monitoring', type:'security',
    tags:['anomalies','clean','none','monitoring'],
    desc:'Use when monitoring detects no anomalies.',
    use:['Anomaly detection','Behavior monitoring','Baseline checks'],
    build:()=> M(1.4, P.waveform(true)) + check() },

  { id:'no-suspicious-activity', title:'No Suspicious Activity', category:'Monitoring', type:'security',
    tags:['suspicious','clean','activity','safe'],
    desc:'Use when no suspicious activity is detected.',
    use:['Security monitoring','User behavior','Threat feeds'],
    build:()=> M(1.4, P.eyeScan(true)) + check() },

  { id:'no-unusual-behavior', title:'No Unusual Behavior', category:'Monitoring', type:'security',
    tags:['behavior','normal','clean','baseline'],
    desc:'Use when behavior is within normal bounds.',
    use:['UEBA','Behavior analytics','Trend monitoring'],
    build:()=> M(1.35, P.lineChart(false) , -4) + check() },

  { id:'no-incidents-detected', title:'No Incidents Detected', category:'Monitoring', type:'security',
    tags:['incidents','clean','none','security'],
    desc:'Use when no incidents have been detected.',
    use:['Incident queues','SOC dashboards','Security overviews'],
    build:()=> M(1.35, P.shield('url(#gLav)', check(0,0,0.9))) },

  { id:'no-alerts-triggered', title:'No Alerts Triggered', category:'Monitoring', type:'security',
    tags:['alerts','clean','none','notifications'],
    desc:'Use when no alerts have been triggered.',
    use:['Alert centers','Monitoring rules','On-call views'],
    build:()=> M(1.45, P.bell()) + check(632, 300, 1) },

  { id:'no-threat-detections', title:'No Threat Detections', category:'Monitoring', type:'security',
    tags:['threats','clean','none','defense'],
    desc:'Use when no threats have been detected.',
    use:['Threat detection','EDR / XDR','Defense dashboards'],
    build:()=> M(1.35, P.shield('url(#gLav)', P.eyeScan(true).replace(/scale\([^)]*\)/,''))) ,
    _alt:1, build2:()=> M(1.35, P.shield('url(#gLav)', at(0,0,0.42,P.eyeScan(true)))) },

  { id:'no-risk-findings', title:'No Risk Findings', category:'Monitoring', type:'security',
    tags:['risk','clean','findings','none'],
    desc:'Use when a risk assessment finds nothing.',
    use:['Risk registers','Assessment results','Posture reviews'],
    build:()=> M(1.35, P.warning('url(#gLav)')) + check() },

  { id:'no-malware-detections', title:'No Malware Detections', category:'Monitoring', type:'security',
    tags:['malware','clean','none','scan'],
    desc:'Use when a scan finds no malware.',
    use:['Antivirus scans','File scanning','Endpoint checks'],
    build:()=> M(1.15, P.bug(), -8) + acc(P.shield('url(#gLav)', check(0,0,0.7)), 636, 470, 0.62) },

  { id:'no-indicators-found', title:'No Indicators Found', category:'Monitoring', type:'security',
    tags:['indicators','ioc','none','clean'],
    desc:'Use when no indicators of compromise are found.',
    use:['IOC hunting','Threat intel','Detection rules'],
    build:()=> M(1.2, P.nodeGraph(false), -6) + acc(P.magnifier(check(0,0,0.5)), 632, 486, 0.8) },

  { id:'no-investigation-results', title:'No Investigation Results', category:'Monitoring', type:'security',
    tags:['investigation','results','none','case'],
    desc:'Use when an investigation returns no results.',
    use:['Case management','Forensics','Threat hunting'],
    build:()=> M(1.15, P.clipboard(false), -6) + acc(P.magnifier(), 636, 486, 0.82) },

  // ===================== D. IDENTITY & ACCESS STATES =====================
  { id:'no-users-found', title:'No Users Found', category:'Identity', type:'identity',
    tags:['users','identity','empty','directory'],
    desc:'Use when no users match the current view.',
    use:['User directories','Member lists','Identity search'],
    build:()=> M(1.4, P.userGrid(true)) },

  { id:'no-groups-found', title:'No Groups Found', category:'Identity', type:'identity',
    tags:['groups','identity','empty','teams'],
    desc:'Use when no groups exist or match.',
    use:['Group management','Team lists','Directory groups'],
    build:()=> M(1.35, P.userGrid(true)) + at(CX, CY+96, 1, dashedRegion(-80,-14,160,28,10)) },

  { id:'no-roles-found', title:'No Roles Found', category:'Identity', type:'identity',
    tags:['roles','identity','empty','rbac'],
    desc:'Use when no roles are defined.',
    use:['Role management','RBAC setup','Permission roles'],
    build:()=> M(1.35, P.badge()) + at(CX+96, CY, 1, dashedRegion(-30,-40,60,80,12)) },

  { id:'no-identities-synced', title:'No Identities Synced', category:'Identity', type:'identity',
    tags:['identity','sync','empty','directory'],
    desc:'Use when no identities have been synced.',
    use:['Directory sync','SCIM provisioning','Identity import'],
    build:()=> M(1.2, P.userCard(), -6) + acc(P.syncArrows(true), 620, 476, 0.7) },

  { id:'no-inactive-users', title:'No Inactive Users', category:'Identity', type:'identity',
    tags:['inactive','users','clean','none'],
    desc:'Use when there are no inactive users.',
    use:['Inactivity reports','Account hygiene','License reviews'],
    build:()=> M(1.3, P.userGrid(false)) + acc(P.clock(false), 620, 476, 0.5) },

  { id:'no-stale-accounts', title:'No Stale Accounts', category:'Identity', type:'identity',
    tags:['stale','accounts','clean','hygiene'],
    desc:'Use when no stale accounts are found.',
    use:['Account cleanup','Dormant accounts','Access hygiene'],
    build:()=> M(1.2, P.userCard(), -6) + acc(P.clock(false), 616, 478, 0.5) + check(636, 296, 0.95) },

  { id:'no-locked-accounts', title:'No Locked Accounts', category:'Identity', type:'identity',
    tags:['locked','accounts','clean','none'],
    desc:'Use when no accounts are locked.',
    use:['Lockout reports','Account status','Login security'],
    build:()=> M(1.2, P.userCard(), -6) + acc(P.lock('url(#gLav)'), 616, 478, 0.62) + check(640, 296, 0.95) },

  { id:'no-privileged-accounts', title:'No Privileged Accounts', category:'Identity', type:'identity',
    tags:['privileged','admin','accounts','none'],
    desc:'Use when no privileged accounts exist in scope.',
    use:['PAM reviews','Admin audits','Least-privilege checks'],
    build:()=> M(1.2, P.userCard(), -6) + acc(P.keyObj(), 616, 480, 0.9) },

  { id:'no-orphaned-accounts', title:'No Orphaned Accounts', category:'Identity', type:'identity',
    tags:['orphaned','accounts','clean','ownerless'],
    desc:'Use when no orphaned accounts are found.',
    use:['Ownership audits','Joiner-mover-leaver','Account reviews'],
    build:()=> M(1.25, P.userCard(), -6) + acc(P.chain(true), 612, 486, 0.72) + check(640, 296, 0.95) },

  { id:'no-external-users', title:'No External Users', category:'Identity', type:'identity',
    tags:['external','guests','users','none'],
    desc:'Use when there are no external users.',
    use:['Guest access','B2B collaboration','External sharing'],
    build:()=> M(1.25, P.userGrid(false)) + acc(P.gate(), 620, 470, 0.42) },

  { id:'no-disabled-users', title:'No Disabled Users', category:'Identity', type:'identity',
    tags:['disabled','users','none','status'],
    desc:'Use when no user accounts are disabled.',
    use:['Account status','Deactivation reports','Directory hygiene'],
    build:()=> M(1.3, P.userGrid(false)) + acc(noRing(0,0,0.7,P.C.lavInk), 624, 470, 0.9) },

  { id:'no-admin-roles', title:'No Admin Roles', category:'Identity', type:'identity',
    tags:['admin','roles','none','privilege'],
    desc:'Use when no administrator roles are assigned.',
    use:['Admin governance','Role assignments','Privilege reviews'],
    build:()=> M(1.25, P.badge(), -6) + acc(P.keyObj(), 616, 480, 0.85) },

  { id:'no-access-paths', title:'No Access Paths', category:'Identity', type:'identity',
    tags:['access','paths','graph','none'],
    desc:'Use when no access paths are found to a resource.',
    use:['Access-path analysis','Attack-path graphs','Entitlement mapping'],
    build:()=> M(1.3, P.nodeGraph(false)) + acc(P.keyObj(), 620, 490, 0.8) },

  { id:'no-login-activity', title:'No Login Activity', category:'Identity', type:'identity',
    tags:['login','activity','none','auth'],
    desc:'Use when there is no login activity.',
    use:['Login history','Session logs','Sign-in reports'],
    build:()=> M(1.2, P.userCard(), -6) + acc(P.waveform(true), 560, 500, 0.5) },

  { id:'no-authentication-events', title:'No Authentication Events', category:'Identity', type:'identity',
    tags:['authentication','events','none','logs'],
    desc:'Use when no authentication events are recorded.',
    use:['Auth event logs','SIEM auth feeds','Sign-in monitoring'],
    build:()=> M(1.25, P.fingerprint(), -6) + acc(P.timeline(true), 616, 476, 0.5) },

  { id:'no-mfa-issues', title:'No MFA Issues', category:'Identity', type:'identity',
    tags:['mfa','clean','auth','none'],
    desc:'Use when no MFA issues are detected.',
    use:['MFA coverage','Auth posture','Enrollment reviews'],
    build:()=> M(1.3, P.shield('url(#gLav)', P.g(0,4,1.1,P.lock('url(#gPearl)')))) + check(640, 300, 0.95) },

  { id:'access-denied', title:'Access Denied', category:'Access', type:'identity',
    tags:['access','denied','blocked','permission'],
    desc:'Use when the user is not permitted to view a resource.',
    use:['403 pages','Restricted areas','Permission blocks'],
    build:()=> M(1.4, P.gate()) },

  { id:'access-request-pending', title:'Access Request Pending', category:'Access', type:'identity',
    tags:['access','pending','request','waiting'],
    desc:'Use while an access request awaits approval.',
    use:['Access requests','Approval queues','Just-in-time access'],
    build:()=> M(1.3, P.gate()) + acc(P.clock(false), 626, 452, 0.5) },

  { id:'no-access-requests', title:'No Access Requests', category:'Access', type:'identity',
    tags:['access','requests','none','empty'],
    desc:'Use when there are no pending access requests.',
    use:['Request inboxes','Approval dashboards','Access workflows'],
    build:()=> M(1.4, P.tray()) + acc(P.keyObj(), 600, 470, 0.7) },

  { id:'no-permission-entries', title:'No Permission Entries', category:'Access', type:'identity',
    tags:['permissions','entries','empty','acl'],
    desc:'Use when a resource has no permission entries.',
    use:['ACL views','Permission tables','Sharing settings'],
    build:()=> M(1.4, P.matrix(false).replace('gLavDeep','gInner')) ,
    build2:()=> M(1.4, `${P.rrect(-96,-70,192,148,14,'url(#gPearl)')}${P.rrect(-96,-70,192,148,14,'none','stroke="'+P.C.strokeSoft+'" stroke-width="2.5"')}${dashedRegion(-80,-54,160,120,10)}`) },

  { id:'no-risky-permissions', title:'No Risky Permissions', category:'Access', type:'identity',
    tags:['permissions','risk','clean','none'],
    desc:'Use when no risky permissions are found.',
    use:['Permission risk','Entitlement reviews','Access analytics'],
    build:()=> M(1.15, P.matrix(true), -6) + acc(P.shield('url(#gLav)', check(0,0,0.7)), 636, 466, 0.58) },

  { id:'no-excessive-permissions', title:'No Excessive Permissions', category:'Access', type:'identity',
    tags:['permissions','excessive','clean','least-privilege'],
    desc:'Use when no excessive permissions are detected.',
    use:['Least-privilege audits','Right-sizing access','Entitlement cleanup'],
    build:()=> M(1.4, P.matrix(true)) + check(636, 300, 0.9) },

  { id:'no-permission-changes', title:'No Permission Changes', category:'Access', type:'identity',
    tags:['permissions','changes','none','audit'],
    desc:'Use when no permission changes have occurred.',
    use:['Change tracking','Permission drift','Audit windows'],
    build:()=> M(1.25, P.matrix(false), -6) + acc(P.clock(false), 620, 476, 0.48) },

  { id:'no-entitlement-issues', title:'No Entitlement Issues', category:'Access', type:'identity',
    tags:['entitlements','clean','none','access'],
    desc:'Use when no entitlement issues are found.',
    use:['Entitlement management','Access certification','Governance'],
    build:()=> M(1.5, P.keyObj()) + check(620, 320, 1) },

  { id:'no-permission-inheritance-issues', title:'No Inheritance Issues', category:'Access', type:'identity',
    tags:['inheritance','permissions','clean','tree'],
    desc:'Use when no permission-inheritance issues exist.',
    use:['Inheritance analysis','Folder ACLs','Nested groups'],
    build:()=> M(1.3, P.nodeGraph(false)) + check(632, 470, 0.9) },

  { id:'no-access-violations', title:'No Access Violations', category:'Access', type:'identity',
    tags:['access','violations','clean','none'],
    desc:'Use when no access violations are detected.',
    use:['Violation monitoring','Policy enforcement','Access audits'],
    build:()=> M(1.35, P.gate()) + check(636, 300, 0.95) },

  // ===================== E. DATA / FILE SECURITY STATES =====================
  { id:'no-sensitive-data-found', title:'No Sensitive Data Found', category:'Data Security', type:'security',
    tags:['sensitive','data','clean','scan'],
    desc:'Use when no sensitive data is found.',
    use:['Data classification','DLP scans','Content discovery'],
    build:()=> M(1.2, P.fileDoc(150,180,'url(#gPearl)') + P.docLines(0,-58,84,4), -6) + acc(P.shield('url(#gLav)', check(0,0,0.7)), 636, 470, 0.56) },

  { id:'no-exposed-files', title:'No Exposed Files', category:'Data Security', type:'security',
    tags:['exposed','files','clean','none'],
    desc:'Use when no exposed files are found.',
    use:['Exposure scans','Public access checks','Data risk'],
    build:()=> M(1.2, P.fileDoc(150,180,'url(#gPearl)'), -6) + acc(P.lock('url(#gLav)'), 620, 476, 0.62) + check(640, 292, 0.9) },

  { id:'no-public-links', title:'No Public Links', category:'Data Security', type:'security',
    tags:['public','links','clean','sharing'],
    desc:'Use when no public links exist.',
    use:['Sharing audits','Link governance','External exposure'],
    build:()=> M(1.4, P.chain(false)) + acc(P.lock('url(#gLav)'), 604, 484, 0.6) + check(640, 300, 0.9) },

  { id:'no-shared-files', title:'No Shared Files', category:'Data Security', type:'security',
    tags:['shared','files','none','sharing'],
    desc:'Use when no files are shared.',
    use:['Sharing overviews','Collaboration audits','Access reviews'],
    build:()=> M(1.2, P.fileDoc(150,180,'url(#gPearl)'), -6) + acc(P.chain(true), 616, 486, 0.72) },

  { id:'no-data-leaks-detected', title:'No Data Leaks Detected', category:'Data Security', type:'security',
    tags:['leaks','data','clean','dlp'],
    desc:'Use when no data leaks are detected.',
    use:['DLP monitoring','Exfiltration checks','Leak detection'],
    build:()=> M(1.15, P.droplet('url(#gLav)'), -6) + acc(P.shield('url(#gLav)', check(0,0,0.7)), 636, 468, 0.56) },

  { id:'no-stale-data', title:'No Stale Data', category:'Data Security', type:'security',
    tags:['stale','data','clean','lifecycle'],
    desc:'Use when no stale data is found.',
    use:['Data lifecycle','Retention reviews','Storage hygiene'],
    build:()=> M(1.15, P.database(), -6) + acc(P.clock(false), 620, 470, 0.5) + check(640, 292, 0.9) },

  { id:'no-unowned-files', title:'No Unowned Files', category:'Data Security', type:'security',
    tags:['unowned','files','clean','ownership'],
    desc:'Use when all files have an owner.',
    use:['Ownership reviews','Data governance','Stewardship'],
    build:()=> M(1.2, P.fileDoc(150,180,'url(#gPearl)'), -6) + acc(at(0,0,1,dashedRegion(-28,-28,56,56,28)+P.path('M-14 20 A18 18 0 0 1 14 20 Z',P.C.decor)), 616, 470, 0.85) + check(642, 292, 0.9) },

  { id:'no-large-files', title:'No Large Files', category:'Data Security', type:'security',
    tags:['large','files','clean','storage'],
    desc:'Use when no oversized files are found.',
    use:['Storage optimisation','Quota reviews','Capacity checks'],
    build:()=> M(1.25, P.docStack()) + check(636, 300, 0.9) },

  { id:'no-duplicate-files', title:'No Duplicate Files', category:'Data Security', type:'security',
    tags:['duplicate','files','clean','dedupe'],
    desc:'Use when no duplicate files are found.',
    use:['Deduplication','Storage cleanup','Data hygiene'],
    build:()=> M(1.1, at(-30,-20,1,P.fileDoc(120,150,'url(#gInner)')) + at(24,18,1,P.fileDoc(120,150,'url(#gPearl)'))) + check(636, 300, 0.9) },

  { id:'no-classified-items', title:'No Classified Items', category:'Data Security', type:'security',
    tags:['classified','labels','none','classification'],
    desc:'Use when no items are classified.',
    use:['Classification coverage','Label management','Sensitivity review'],
    build:()=> M(1.2, P.fileDoc(150,180,'url(#gPearl)'), -6) + acc(P.ticket(), 600, 484, 0.7) },

  { id:'no-scanned-repositories', title:'No Scanned Repositories', category:'Data Security', type:'security',
    tags:['repositories','scan','none','discovery'],
    desc:'Use when no repositories have been scanned.',
    use:['Scan coverage','Repo onboarding','Data mapping'],
    build:()=> M(1.15, P.database(), -6) + acc(P.magnifier(), 632, 486, 0.8) },

  { id:'no-folders-at-risk', title:'No Folders at Risk', category:'Data Security', type:'security',
    tags:['folders','risk','clean','none'],
    desc:'Use when no folders are flagged at risk.',
    use:['Folder risk','Open-access folders','Permission risk'],
    build:()=> M(1.35, P.folder(false)) + acc(P.shield('url(#gLav)', check(0,0,0.7)), 620, 460, 0.55) },

  { id:'no-suspicious-downloads', title:'No Suspicious Downloads', category:'Data Security', type:'security',
    tags:['downloads','suspicious','clean','none'],
    desc:'Use when no suspicious downloads are found.',
    use:['Download monitoring','Exfil detection','Activity review'],
    build:()=> M(1.35, P.transferArrow(false)) + check(628, 316, 0.95) },

  { id:'no-suspicious-uploads', title:'No Suspicious Uploads', category:'Data Security', type:'security',
    tags:['uploads','suspicious','clean','none'],
    desc:'Use when no suspicious uploads are found.',
    use:['Upload monitoring','Malware staging','Activity review'],
    build:()=> M(1.35, P.transferArrow(true)) + check(628, 316, 0.95) },

  { id:'no-file-changes', title:'No File Changes', category:'Data Security', type:'security',
    tags:['file','changes','none','integrity'],
    desc:'Use when no file changes are detected.',
    use:['File integrity','Change monitoring','FIM dashboards'],
    build:()=> M(1.2, P.fileDoc(150,180,'url(#gPearl)'), -6) + acc(P.syncArrows(true), 616, 478, 0.5) },

  { id:'no-deleted-items', title:'No Deleted Items', category:'Data Security', type:'security',
    tags:['deleted','trash','none','recycle'],
    desc:'Use when there are no deleted items.',
    use:['Recycle bins','Deletion logs','Recovery views'],
    build:()=> M(1.4, P.trash()) + at(CX, CY-20, 1, dashedRegion(-40,-8,80,20,8)) },

  { id:'no-quarantine-items', title:'No Quarantine Items', category:'Data Security', type:'security',
    tags:['quarantine','clean','none','isolation'],
    desc:'Use when nothing is in quarantine.',
    use:['Quarantine queues','Isolation','Malware handling'],
    build:()=> M(1.35, P.shield('url(#gLav)', dashedRegion(-40,-30,80,64,10))) },

  { id:'no-protected-resources', title:'No Protected Resources', category:'Data Security', type:'security',
    tags:['protected','resources','none','empty'],
    desc:'Use when no resources are under protection.',
    use:['Protection coverage','Policy scope','Security onboarding'],
    build:()=> M(1.3, P.shield('url(#gLav)', at(0,0,1,dashedRegion(-40,-40,80,80,12)))) },

  { id:'no-vault-items', title:'No Vault Items', category:'Data Security', type:'security',
    tags:['vault','secrets','none','empty'],
    desc:'Use when a vault has no stored items.',
    use:['Secret vaults','Credential stores','Key management'],
    build:()=> M(1.25, P.vault(true)) },

  // ===================== F. COMPLIANCE / AUDIT STATES =====================
  { id:'no-policies', title:'No Policies', category:'Compliance', type:'compliance',
    tags:['policies','none','empty','governance'],
    desc:'Use when no policies are defined.',
    use:['Policy management','Governance setup','Rule libraries'],
    build:()=> M(1.25, P.fileDoc(150,180,'url(#gPearl)') + at(0,0,1,dashedRegion(-54,-56,108,120,12))) + acc(P.policyDoc().split('</path>')[0]?'':''),
    build2:()=> M(1.3, P.policyDoc()) + at(CX+92, CY, 1, dashedRegion(-24,-40,48,80,12)) },

  { id:'no-policy-violations', title:'No Policy Violations', category:'Compliance', type:'compliance',
    tags:['policy','violations','clean','none'],
    desc:'Use when no policy violations are found.',
    use:['Policy enforcement','Compliance dashboards','Violation reports'],
    build:()=> M(1.25, P.policyDoc(), -6) + check(636, 300, 0.95) },

  { id:'no-compliance-issues', title:'No Compliance Issues', category:'Compliance', type:'compliance',
    tags:['compliance','clean','none','audit'],
    desc:'Use when no compliance issues are detected.',
    use:['Compliance posture','Framework checks','Control status'],
    build:()=> M(1.15, P.clipboard(false), -6) + acc(P.badge(), 632, 466, 0.5) },

  { id:'no-audit-records', title:'No Audit Records', category:'Compliance', type:'compliance',
    tags:['audit','records','none','logs'],
    desc:'Use when there are no audit records.',
    use:['Audit trails','Compliance logs','Evidence stores'],
    build:()=> M(1.2, P.timeline(true), -6) + acc(P.magnifier(), 632, 490, 0.78) },

  { id:'no-audit-trail', title:'No Audit Trail', category:'Compliance', type:'compliance',
    tags:['audit','trail','none','history'],
    desc:'Use when no audit trail is available.',
    use:['Audit history','Change trails','Forensic timelines'],
    build:()=> M(1.55, P.timeline(true)) },

  { id:'no-review-tasks', title:'No Review Tasks', category:'Compliance', type:'compliance',
    tags:['review','tasks','none','empty'],
    desc:'Use when there are no review tasks.',
    use:['Access reviews','Certification campaigns','Review queues'],
    build:()=> M(1.4, P.clipboard(true)) },

  { id:'no-certifications', title:'No Certifications', category:'Compliance', type:'compliance',
    tags:['certifications','none','empty','attestation'],
    desc:'Use when no certifications exist.',
    use:['Certification records','Compliance evidence','Attestations'],
    build:()=> M(1.35, P.badge()) + at(CX+96, CY, 1, dashedRegion(-24,-40,48,80,12)) },

  { id:'no-governance-rules', title:'No Governance Rules', category:'Compliance', type:'compliance',
    tags:['governance','rules','none','policy'],
    desc:'Use when no governance rules are configured.',
    use:['Governance setup','Rule engines','Policy automation'],
    build:()=> M(1.2, P.policyDoc(), -6) + acc(P.gear(38), 632, 470, 0.9) },

  { id:'no-exceptions', title:'No Exceptions', category:'Compliance', type:'compliance',
    tags:['exceptions','clean','none','policy'],
    desc:'Use when no exceptions are recorded.',
    use:['Exception tracking','Policy waivers','Risk acceptance'],
    build:()=> M(1.35, P.clipboard(false)) + check(636, 300, 0.9) },

  { id:'no-remediation-tasks', title:'No Remediation Tasks', category:'Compliance', type:'compliance',
    tags:['remediation','tasks','clean','none'],
    desc:'Use when there are no remediation tasks.',
    use:['Remediation queues','Fix tracking','Risk closure'],
    build:()=> M(1.2, P.clipboard(false), -6) + acc(P.gear(38), 628, 474, 0.85) + check(636, 292, 0.85) },

  { id:'no-attestation-records', title:'No Attestation Records', category:'Compliance', type:'compliance',
    tags:['attestation','records','none','empty'],
    desc:'Use when there are no attestation records.',
    use:['Attestation history','Certification logs','Compliance evidence'],
    build:()=> M(1.2, P.fileDoc(150,180,'url(#gPearl)'), -6) + acc(P.badge(), 628, 470, 0.5) },

  { id:'no-control-failures', title:'No Control Failures', category:'Compliance', type:'compliance',
    tags:['controls','clean','none','failures'],
    desc:'Use when no control failures are detected.',
    use:['Control testing','SOC2 / ISO checks','Compliance status'],
    build:()=> M(1.35, P.shield('url(#gLav)', check(0,0,0.9))) },

  { id:'no-findings', title:'No Findings', category:'Compliance', type:'compliance',
    tags:['findings','clean','none','audit'],
    desc:'Use when an assessment produced no findings.',
    use:['Assessment results','Audit findings','Pen-test reports'],
    build:()=> M(1.15, P.clipboard(false), -6) + acc(P.magnifier(check(0,0,0.5)), 634, 486, 0.78) },

  { id:'no-investigations', title:'No Investigations', category:'Compliance', type:'compliance',
    tags:['investigations','none','empty','cases'],
    desc:'Use when no investigations are open.',
    use:['Case queues','Investigation lists','SOC workflows'],
    build:()=> M(1.3, P.folder(true)) + acc(P.magnifier(), 616, 462, 0.72) },

  { id:'no-approvals-pending', title:'No Approvals Pending', category:'Compliance', type:'compliance',
    tags:['approvals','pending','clean','none'],
    desc:'Use when no approvals are awaiting action.',
    use:['Approval inboxes','Workflow queues','Sign-off dashboards'],
    build:()=> M(1.35, P.clipboard(false)) + check(636, 300, 0.9) },

  // ===================== G. REPORTS / ANALYTICS STATES =====================
  { id:'no-reports', title:'No Reports', category:'Reports', type:'reports',
    tags:['reports','none','empty','documents'],
    desc:'Use when no reports have been created.',
    use:['Report libraries','Saved reports','Reporting home'],
    build:()=> M(1.25, P.reportSheet(), -6) + at(CX+92, CY, 1, dashedRegion(-24,-44,48,88,12)) },

  { id:'no-report-data', title:'No Report Data', category:'Reports', type:'reports',
    tags:['report','data','empty','none'],
    desc:'Use when a report has no data.',
    use:['Report renderers','Scheduled reports','Export previews'],
    build:()=> M(1.3, P.fileDoc(150,180,'url(#gPearl)') + P.docLines(0,-66,84,2) + at(0,26,1,P.barChart(true))) },

  { id:'empty-chart', title:'Empty Chart', category:'Reports', type:'reports',
    tags:['chart','empty','none','graph'],
    desc:'Use when a chart has no series to plot.',
    use:['Chart widgets','Analytics tiles','Visualisation panels'],
    build:()=> M(1.4, P.card(300,220) + at(0,0,1,P.barChart(true))) },

  { id:'no-analytics', title:'No Analytics', category:'Reports', type:'reports',
    tags:['analytics','empty','none','metrics'],
    desc:'Use when analytics data is unavailable.',
    use:['Analytics dashboards','Usage insights','Reporting suites'],
    build:()=> M(1.35, P.browserWindow(300,224, at(0,4,1,P.lineChart(true)))) },

  { id:'no-trends-available', title:'No Trends Available', category:'Reports', type:'reports',
    tags:['trends','empty','none','timeseries'],
    desc:'Use when no trend data is available.',
    use:['Trend charts','Time-series views','Forecast panels'],
    build:()=> M(1.5, P.lineChart(true)) },

  { id:'no-insights', title:'No Insights', category:'Reports', type:'reports',
    tags:['insights','empty','none','analytics'],
    desc:'Use when no insights are available yet.',
    use:['Insight panels','Recommendations','AI summaries'],
    build:()=> M(1.3, P.donut(true)) + acc(P.magnifier(), 636, 470, 0.7) },

  { id:'no-metrics', title:'No Metrics', category:'Reports', type:'reports',
    tags:['metrics','empty','none','kpi'],
    desc:'Use when no metrics are available.',
    use:['KPI tiles','Scorecards','Metric dashboards'],
    build:()=> M(1.4, P.card(300,220) + `${at(-84,-40,1,dashedRegion(-40,-24,80,48,10))}${at(0,-40,1,dashedRegion(-40,-24,80,48,10))}${at(84,-40,1,dashedRegion(-40,-24,80,48,10))}${at(0,40,1,P.barChart(true))}`) },

  { id:'no-baseline', title:'No Baseline', category:'Reports', type:'reports',
    tags:['baseline','empty','none','reference'],
    desc:'Use when no baseline has been established.',
    use:['Baseline setup','Comparison bases','Anomaly baselines'],
    build:()=> M(1.4, P.card(300,220) + at(0,0,1, `${P.line(-96,70,96,70,P.C.stroke,3)}${P.line(-96,70,-96,-70,P.C.stroke,3)}${P.line(-96,0,96,0,P.C.dash,4,'stroke-dasharray="10 10"')}`)) },

  { id:'no-comparison-data', title:'No Comparison Data', category:'Reports', type:'reports',
    tags:['comparison','empty','none','benchmark'],
    desc:'Use when there is nothing to compare against.',
    use:['A/B comparisons','Period-over-period','Benchmarks'],
    build:()=> M(1.4, at(-70,0,1,dashedRegion(-46,-70,92,140,12)) + at(70,0,1,dashedRegion(-46,-70,92,140,12)) + at(0,0,1,`${P.line(-8,-10,8,-10,P.C.decor,6)}${P.line(-8,10,8,10,P.C.decor,6)}`)) },

  { id:'no-summary-available', title:'No Summary Available', category:'Reports', type:'reports',
    tags:['summary','empty','none','overview'],
    desc:'Use when no summary can be produced.',
    use:['Summary panels','Executive overviews','Digest views'],
    build:()=> M(1.3, P.fileDoc(160,190,'url(#gPearl)') + at(0,0,1, dashedRegion(-58,-64,116,132,12))) },

  // ===================== H. COLLABORATION / WORKFLOW STATES =====================
  { id:'no-tasks', title:'No Tasks', category:'Workflow', type:'workflow',
    tags:['tasks','none','empty','todo'],
    desc:'Use when there are no tasks.',
    use:['Task lists','To-do panels','Work queues'],
    build:()=> M(1.4, P.clipboard(true)) },

  { id:'no-assigned-reviews', title:'No Assigned Reviews', category:'Workflow', type:'workflow',
    tags:['reviews','assigned','none','empty'],
    desc:'Use when no reviews are assigned to the user.',
    use:['Review assignments','My reviews','Approval work'],
    build:()=> M(1.15, P.clipboard(false), -6) + acc(P.userCard(), 636, 480, 0.42) },

  { id:'no-comments', title:'No Comments', category:'Workflow', type:'workflow',
    tags:['comments','none','empty','discussion'],
    desc:'Use when there are no comments.',
    use:['Comment threads','Discussions','Review notes'],
    build:()=> M(1.5, P.bubbles(true)) },

  { id:'no-tickets', title:'No Tickets', category:'Workflow', type:'workflow',
    tags:['tickets','none','empty','support'],
    desc:'Use when there are no tickets.',
    use:['Ticket queues','Support inboxes','Issue lists'],
    build:()=> M(1.4, P.ticket()) + at(CX, CY+70, 1, dashedRegion(-70,-14,140,28,10)) },

  { id:'no-workflows', title:'No Workflows', category:'Workflow', type:'workflow',
    tags:['workflows','none','empty','automation'],
    desc:'Use when no workflows are defined.',
    use:['Workflow builders','Automation lists','Process maps'],
    build:()=> M(1.3, P.nodeGraph(false)) + at(CX, CY+96, 1, dashedRegion(-80,-14,160,28,10)) },

  { id:'no-automations', title:'No Automations', category:'Workflow', type:'workflow',
    tags:['automations','none','empty','rules'],
    desc:'Use when no automations are configured.',
    use:['Automation rules','Triggers','Playbooks'],
    build:()=> M(1.3, P.gear(60)) + acc(P.syncArrows(true), 616, 470, 0.55) },

  { id:'no-queued-jobs', title:'No Queued Jobs', category:'Workflow', type:'workflow',
    tags:['jobs','queue','none','empty'],
    desc:'Use when the job queue is empty.',
    use:['Job queues','Batch runs','Processing pipelines'],
    build:()=> M(1.4, P.queue(true)) },

  { id:'no-run-history', title:'No Run History', category:'Workflow', type:'workflow',
    tags:['runs','history','none','empty'],
    desc:'Use when there is no run history.',
    use:['Pipeline runs','Job history','Execution logs'],
    build:()=> M(1.2, P.timeline(true), -6) + acc(P.clock(false), 620, 476, 0.48) },

  { id:'no-approvals', title:'No Approvals', category:'Workflow', type:'workflow',
    tags:['approvals','none','empty','signoff'],
    desc:'Use when there are no approvals to show.',
    use:['Approval lists','Sign-off queues','Gate reviews'],
    build:()=> M(1.2, P.clipboard(false), -6) + acc(P.badge(), 630, 470, 0.5) },

  { id:'no-escalations', title:'No Escalations', category:'Workflow', type:'workflow',
    tags:['escalations','clean','none','priority'],
    desc:'Use when there are no escalations.',
    use:['Escalation queues','On-call','Priority handling'],
    build:()=> M(1.35, P.flag(true)) + check(636, 300, 0.9) },

  // ===================== I. FILE ACTIONS =====================
  { id:'drag-and-drop', title:'Drag and Drop', category:'File Actions', type:'action',
    tags:['drag','drop','upload','dropzone','file'],
    desc:'Use for a drag-and-drop upload area.',
    use:['File drop zones','Upload areas','Bulk import screens'],
    build:()=> M(1.25, dashedRegion(-132,-98,264,196,20)
      + at(2,-8,1, P.rot(-7,0,0, P.fileDoc(96,120,'url(#gPearl)') + P.docLines(0,-30,52,3))))
      + acc(P.cursor(), 588, 452, 1.35) },

  { id:'upload', title:'Upload', category:'File Actions', type:'action',
    tags:['upload','cloud','transfer','file'],
    desc:'Use for uploading content to the cloud.',
    use:['Cloud upload','File sync','Media upload'],
    build:()=> M(1.5, P.cloudObj()
      + at(0,10,1, `${P.rrect(-8,-4,16,30,5,P.C.white)}${P.path('M0 -22 L18 -2 L-18 -2 Z',P.C.white)}`)) },

  { id:'upload-file', title:'Upload File', category:'File Actions', type:'action',
    tags:['upload','file','document','import','attach'],
    desc:'Use for uploading a single file.',
    use:['File upload','Attach file','Document import'],
    build:()=> M(1.3, P.fileDoc(130,160,'url(#gPearl)') + P.docLines(0,-42,80,4)) + acc(P.arrowBadge(true), 598, 452, 1.15) },

  { id:'upload-csv', title:'Upload CSV', category:'File Actions', type:'action',
    tags:['upload','csv','spreadsheet','import','data'],
    desc:'Use for uploading or importing a CSV / spreadsheet file.',
    use:['CSV import','Bulk data upload','Spreadsheet import'],
    build:()=> M(1.25, P.csvDoc()) + acc(P.arrowBadge(true), 600, 452, 1.15) },

  { id:'copy', title:'Copy', category:'File Actions', type:'action',
    tags:['copy','duplicate','clone','files'],
    desc:'Use for copying or duplicating an item.',
    use:['Copy actions','Duplicate records','Clone items'],
    build:()=> M(1.35, at(24,24,1, P.fileDoc(118,148,'url(#gLav)'))
      + at(-18,-16,1, P.fileDoc(118,148,'url(#gPearl)') + P.docLines(0,-32,60,3))) },

  { id:'file-deleted', title:'File Deleted', category:'File Actions', type:'action',
    tags:['delete','file','trash','removed'],
    desc:'Use to confirm a file has been deleted.',
    use:['Delete confirmation','Removed items','Trash actions'],
    build:()=> M(1.25, P.trash(), 24)
      + acc(P.rot(-14,0,0, P.fileDoc(80,100,'url(#gPearl)') + P.docLines(0,-24,44,3)), 512, 300, 0.92) },
];

// Resolve final build function (some entries provide a corrected build2)
export function buildFor(entry) {
  const fn = entry.build2 || entry.build;
  return fn();
}
