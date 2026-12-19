const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const engine = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const box = {module: {exports: {}}};
vm.runInNewContext(engine, box);
const {findRoutes, findDiscovery, findOpportunities, opportunityIsVerified, opportunities, relevanceFromAgenda, opportunityRank, meetingRegistry, tucsonDate, hearingNotices, noticeMatches, sources, snapshot, normalize, developmentSample, discoverySources} = box.module.exports;
const now = '2026-12-16';
const desert = 'Desert Springs rezoning';
const saguaro = 'I want to protect saguaros in Tucson';
const garage = 'I want to add a garage in Tucson';
const garageAddress = '5915 E 5th St, Tucson';
let checks = 0;
function test(fn) { fn(); checks++; }

// The earlier, issue-specific Zoning Examiner contract still holds.
test(() => assert.equal(snapshot.checked, now));
test(() => assert.equal(findRoutes(desert, now).hearing.id, 'TP-ENT-1026-00015'));
test(() => assert.equal(findRoutes('tp-ent-1026-00015', now).hearing.id, 'TP-ENT-1026-00015'));
test(() => assert.equal(findRoutes('10129 E. Speedway Blvd.', now).hearing.id, 'TP-ENT-1026-00015'));
test(() => assert.equal(findRoutes('Habitat for Humanity Desert Springs Rezoning', now).hearing, null));
test(() => assert.equal(findRoutes(saguaro, now).hearing, null));
test(() => assert.equal(findRoutes('speedway', now).hearing, null));
test(() => assert.equal(findRoutes('10129 Speedway', now).hearing, null));
test(() => assert.equal(findRoutes('Desert Springs', now).hearing, null));
test(() => assert.equal(findRoutes(desert, '2026-12-17').hearing.date, '2026-12-17'));
test(() => assert.equal(findRoutes(desert, '2026-12-18').hearing, null));
test(() => assert.equal(findRoutes(desert, '2026-12-18').notice.status, 'listed'));
test(() => assert.equal(findRoutes(desert, 'not-a-date').hearing, null));
test(() => assert.equal(findRoutes(desert, '2026-02-30').hearing, null));
test(() => assert.equal(findRoutes('', now).hearing, null));
test(() => assert.equal(findRoutes('   ', now).hearing, null));
test(() => assert.equal(findRoutes(null, now).hearing, null));
test(() => assert.equal(tucsonDate(new Date('2026-12-17T06:59:00Z')), '2026-12-16'));
test(() => assert.equal(tucsonDate(new Date('2026-12-17T07:00:00Z')), '2026-12-17'));
for (const status of ['cancelled', 'canceled', 'postponed', 'continued', 'past', 'unverified', '', null]) {
  test(() => assert.equal(findRoutes(desert, now, [{...hearingNotices[0], status}]).hearing, null));
}
test(() => assert.equal(findRoutes('Sonoran South Solar', now).hearing, null));
test(() => assert.equal(findRoutes('Sonoran South Solar', now).notice.status, 'postponed'));
test(() => assert.equal(findRoutes('Bondante House', now).hearing, null));
test(() => assert.equal(findRoutes('TP-ENT-1026-00016', now).hearing, null));
test(() => assert.equal(findRoutes(desert, now, []).hearing, null));
test(() => assert.equal(findRoutes(desert, now, null).unavailable, true));
test(() => assert.equal(findRoutes(desert, now, hearingNotices, null).unavailable, true));
test(() => assert.equal(findRoutes(desert, now, hearingNotices, {}).hearing, null));
for (const property of ['id', 'time', 'location']) {
  test(() => assert.equal(findRoutes(desert, now, [{...hearingNotices[0], [property]: ''}]).hearing, null));
}
test(() => assert.equal(findRoutes(desert, now, [{...hearingNotices[0], agendaDate: '2026-12-18'}]).hearing, null));
test(() => assert.equal(findRoutes(desert, now, [{...hearingNotices[0], agenda: 'https://example.com/agenda.pdf'}]).hearing, null));
test(() => assert.equal(Object.hasOwn(findRoutes(desert, now), 'councilDate'), false));

// Issue-first discovery: a plain-language concern and location need no case
// ID. The concern keywords identify a small sample, not an impact finding.
test(() => assert.deepEqual(Array.from(findDiscovery(saguaro, 'Tucson, AZ', now).proposals, p => p.id), ['desert-springs', 'booher-garage']));
test(() => assert.deepEqual(Array.from(findDiscovery(saguaro, 'Tucson, AZ', now).concern, t => t.id), ['wildlife']));
test(() => assert.deepEqual(Array.from(findDiscovery(garage, garageAddress, now).proposals, p => p.id), ['desert-springs', 'booher-garage']));
test(() => assert.deepEqual(Array.from(findDiscovery('Garage addition on 5th Street', garageAddress, now).proposals, p => p.id), ['booher-garage']));
test(() => assert.deepEqual(Array.from(findDiscovery('Water and flooding in Tucson', 'Tucson, AZ', now).proposals, p => p.id), ['desert-springs', 'booher-garage']));
test(() => assert.deepEqual(Array.from(findDiscovery('Housing development in Tucson', 'Tucson, AZ', now).concern, t => t.id), ['housing']));
test(() => assert.equal(findDiscovery('I want to protect saguaros', 'Tucson, AZ', now).proposals.length, 0));
test(() => assert.equal(findDiscovery('A concern with no supported topic', 'Tucson, AZ', now).concern.length, 0));
test(() => assert.equal(findDiscovery('Protect saguaros', 'Tucson, AZ', now).proposals.length, 0));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now).scope.state, 'covered'));
test(() => assert.equal(findDiscovery(saguaro, 'Phoenix, AZ', now).scope.state, 'outside'));
test(() => assert.equal(findDiscovery(saguaro, 'Pima County, AZ', now).scope.state, 'covered'));
test(() => assert.equal(findDiscovery(saguaro, '85701, Tucson', now).scope.state, 'covered'));
test(() => assert.equal(findDiscovery(saguaro, '', now).scope.state, 'needs-location'));
test(() => assert.equal(findDiscovery(saguaro, 'Phoenix, AZ', now).routes.length, 0));
test(() => assert.equal(findDiscovery('   ', 'Tucson, AZ', now).proposals.length, 0));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', 'not-a-date').unavailable, true));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now, null).unavailable, true));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now, discoverySources, developmentSample, hearingNotices, null).unavailable, true));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now, discoverySources, [], hearingNotices).routes.length, 0));

// The two requested cases have different evidence and public-input routes.
test(() => assert.equal(developmentSample.find(p => p.id === 'desert-springs').plant.documented, 'Not verified'));
test(() => assert.equal(developmentSample.find(p => p.id === 'desert-springs').plant.preservation, 'Not verified'));
test(() => assert.equal(developmentSample.find(p => p.id === 'booher-garage').plant, null));
test(() => assert.equal(findDiscovery(garage, garageAddress, now).routes.find(r => r.body === 'Board of Adjustment').email, snapshot.boardEmail));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now).routes.find(r => r.process === 'desert-rezoning' && r.kind === 'speak').meeting.date, '2026-12-17'));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now).routes.find(r => r.process === 'desert-rezoning' && r.kind === 'write').email, snapshot.writtenEmail));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now).routes.find(r => r.process === 'desert-council').basis, 'standing-guidance'));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now).routes.find(r => r.process === 'desert-council').meeting, null));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now).routes.some(r => r.process === 'desert-demolition'), false));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now).routes.filter(r => r.kind === 'speak').map(r => r.body).join(','), 'Zoning Examiner,Board of Adjustment'));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now).routes.filter(r => r.kind === 'write').map(r => r.body).join(','), 'Zoning Examiner,Mayor & Council'));
test(() => assert.equal(meetingRegistry.find(m => m.body === 'Mayor & Council').status, 'cancelled'));
test(() => assert.equal(meetingRegistry.find(m => m.body === 'Mayor & Council').agenda, sources.clerkCancelled));
test(() => assert.equal(meetingRegistry.find(m => m.body === 'Board of Adjustment').agenda, sources.boardAgenda));
test(() => assert.equal(sources.packet.includes('tp-ent-1026-00015_web_packet.pdf'), true));
test(() => assert.equal(sources.councilGuide.includes('may-2024_final.pdf'), true));

// No hearing or written-comment window is open once the dated snapshot ends.
for (const [issue, place] of [[saguaro, 'Tucson, AZ'], [garage, garageAddress]]) {
  test(() => assert.equal(findDiscovery(issue, place, '2026-12-17').routes.filter(r => r.kind === 'speak').every(r => r.meeting.date >= '2026-12-17'), true));
  test(() => assert.equal(findDiscovery(issue, place, '2026-12-31').routes.length, 0));
  test(() => assert.equal(findDiscovery(issue, place, '2027-01-05').routes.length, 0));
}
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', '2026-12-30').routes.some(r => r.body === 'Zoning Examiner'), false));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', '2026-12-30').routes.some(r => r.body === 'Board of Adjustment'), false)); // This issue does not match that proposal; the garage case does, below.
test(() => assert.equal(findDiscovery(garage, garageAddress, '2026-12-30').routes.filter(r => r.body === 'Board of Adjustment').length, 0)); // The dated sample expires before its posted hearing; it is not a live clock.
test(() => assert.equal(findDiscovery(garage, garageAddress, '2026-12-31').routes.length, 0));
for (const status of ['cancelled', 'canceled', 'postponed', 'continued', 'past', 'unverified']) {
  test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now, discoverySources, developmentSample, [{...hearingNotices[0], status}]).routes.some(r => r.process === 'desert-rezoning'), false));
}
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now, discoverySources, developmentSample, []).routes.some(r => r.process === 'desert-rezoning'), false));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now, discoverySources, developmentSample, hearingNotices, {...sources, board: 'https://example.com/board'}).routes.some(r => r.body === 'Board of Adjustment'), false));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now, discoverySources, developmentSample, hearingNotices, {...sources, boardAgenda: 'https://example.com/agenda.pdf'}).routes.some(r => r.body === 'Board of Adjustment'), false));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now, discoverySources, developmentSample, hearingNotices, {...sources, councilGuide: 'https://example.com/guide.pdf'}).routes.some(r => r.body === 'Mayor & Council'), false));
test(() => assert.equal(findDiscovery(saguaro, 'Tucson, AZ', now, discoverySources, developmentSample, hearingNotices, {...sources, agenda: 'https://example.com/ze.pdf'}).routes.some(r => r.process === 'desert-rezoning'), false));
test(() => {
  const records = [{...hearingNotices[0], status: 'cancelled'}];
  findRoutes(desert, now, records);
  assert.equal(records[0].status, 'cancelled');
  assert.equal(hearingNotices[0].status, 'listed');
});

console.log(`${checks} logic checks passed`);


// Opportunity-first: the concern and place are enough. The public-comment
// list is independent of the user's knowledge of a proposal or a case ID.
const saguaroInput='I want to protect saguaros in Tucson';
const waterInput='I’m concerned about water and flooding';
const climateInput='I care about climate in Tucson';
const live = (issue, loc= 'Tucson, AZ', date=now) => findOpportunities(issue,loc,date);
const rank = o => opportunityRank(o);
const waterAt = o => live(waterInput).watch.find(x => x.id === o);
test(() => assert.deepEqual(Array.from(live(saguaroInput).verified, o => o.id), ['lac-121626', 'council-write-standing']));
test(() => assert.deepEqual(Array.from(live(saguaroInput).verified, o => o.kind), ['public-comment','written-guidance']));
test(() => assert.deepEqual(Array.from(live(saguaroInput).watch, o => o.id), ['council-meeting-watch']));
test(() => assert.equal(live(saguaroInput).verified[0].body, 'Landscape Advisory Committee'));
test(() => assert.equal(live(saguaroInput).verified[0].deadline, null));
test(() => assert.match(live(saguaroInput).verified[0].how, /Call to the Audience \(time permitting\)/));
test(() => assert.match(live(saguaroInput).verified[0].at, /3:30–5:00 p\.m\./));
test(() => assert.match(live(saguaroInput).verified[0].official.excerpt, /Call to the Audience/));
test(() => assert.equal(live(saguaroInput).verified[0].official.url, sources.lacAgenda));
test(() => assert.equal(live(saguaroInput).verified[0].official.page, 1));
test(() => assert.match(live(saguaroInput).verified[0].matter, /Plant List \+ Memo to M&C/));
test(() => assert.equal(live(saguaroInput).verified[0].email, null));
test(() => assert.equal(live(saguaroInput).verified[1].email, snapshot.clerkEmail));
test(() => assert.equal(live(saguaroInput).verified[1].status, 'standing'));
test(() => assert.equal(live(saguaroInput).verified[1].official.page, 2));
test(() => assert.equal(live(saguaroInput).verified[1].deadline, undefined));
test(() => assert.match(live(saguaroInput).verified[1].how, /No general written-comment deadline is posted/));
test(() => assert.match(live(saguaroInput).verified[1].how, /PO Box 27210/));
test(() => assert.deepEqual(Array.from(live(saguaroInput).topics), ['wildlife']));
test(() => assert.deepEqual(Array.from(live(waterInput).verified, o => o.id), []));
test(() => assert.equal(live(waterInput).watch[0].body, 'Citizens’ Water Advisory Committee'));
test(() => assert.equal(live(waterInput).watch[0].email, undefined));
test(() => assert.equal(live(waterInput).watch[0].deadline, undefined));
test(() => assert.match(live(waterInput).watch[0].how, /No open main-body meeting or written-comment window is verified/));
test(() => assert.equal(live(waterInput).watch[0].official, undefined));
test(() => assert.equal(live(waterInput).watch[0].relevance.level, 'no-item'));
test(() => assert.match(live(waterInput).watch[0].at, /canceled/));
test(() => assert.equal(live(waterInput).watch[0].kind, 'meeting-watch'));
test(() => assert.deepEqual(Array.from(live(waterInput).watch, o => o.id), ['cwac-main-watch']));
test(() => assert.equal(live(saguaroInput).verified.some(o=>o.body.includes('Water')), false));
test(() => assert.equal(live(waterInput).watch.some(o=>o.body.includes('Landscape')), false));
test(() => assert.equal(live(waterInput).verified.some(o=>o.email===snapshot.writtenEmail), false));
test(() => assert.equal(live(waterInput).verified.some(o=>o.email===snapshot.boardEmail), false));
test(() => assert.deepEqual(Array.from(live('I want more housing development in Tucson').verified, o => o.id), []));
test(() => assert.deepEqual(Array.from(live('I want more housing development in Tucson').watch, o => o.id), ['pc-cancel-121626']));
test(() => assert.equal(live(saguaroInput).watch.find(o=>o.body==='Planning Commission'), undefined));
test(() => assert.equal(live('I want more housing development in Tucson').watch.find(o=>o.body==='Planning Commission').status, 'cancelled'));
test(() => assert.equal(live(saguaroInput).watch.find(o=>o.body==='Mayor & Council').status, 'cancelled'));
test(() => assert.match(live(saguaroInput).watch.find(o=>o.body==='Mayor & Council').at, /CANCELED/));
test(() => assert.equal(live(climateInput).verified.some(o=>o.id==='lac-121626'), false));
test(() => assert.deepEqual(Array.from(live(climateInput).watch, o => o.id), ['cces-retreat-121226']));
test(() => assert.equal(live(climateInput).watch[0].status, 'past'));
test(() => assert.match(live(climateInput).watch[0].at, /December 12, 2026/));
test(() => assert.equal(live(climateInput).watch[0].title.includes('past'), true));
test(() => assert.equal(live('A concern with no verified match','Tucson, AZ').verified.length, 0));
test(() => assert.equal(live('A concern with no verified match','Tucson, AZ').watch.length, 0));
test(() => assert.equal(live(saguaroInput,'Phoenix, AZ').unavailable, true));
test(() => assert.equal(live(saguaroInput,'Phoenix, AZ').verified.length, 0));
test(() => assert.equal(live(saguaroInput,'').scope.state, 'needs-location'));
test(() => assert.equal(live('','Tucson, AZ').verified.length, 0));
test(() => assert.equal(live(saguaroInput,'Tucson, AZ','2026-12-17').unavailable, true));
test(() => assert.equal(live(saguaroInput,'Tucson, AZ','not-a-date').unavailable, true));
test(() => assert.equal(findOpportunities(saguaroInput,'Tucson, AZ',now,null).unavailable, true));
test(() => assert.equal(findOpportunities(saguaroInput,'Tucson, AZ',now,discoverySources,null).unavailable, true));
test(() => assert.equal(findOpportunities(saguaroInput,'Tucson, AZ',now,discoverySources,{...sources,lacAgenda:'https://example.com/changed.pdf'}).verified.some(o=>o.id==='lac-121626'), false));
test(() => assert.equal(findOpportunities(saguaroInput,'Tucson, AZ',now,discoverySources,{...sources,lacAgenda:'https://example.com/changed.pdf'}).verified.some(o=>o.id==='council-write-standing'), true));
test(() => assert.equal(findOpportunities(saguaroInput,'Tucson, AZ',now,discoverySources,{...sources,councilGuide:'https://example.com/changed.pdf'}).verified.some(o=>o.id==='council-write-standing'), false));
test(() => assert.equal(findOpportunities(waterInput,'Tucson, AZ',now,discoverySources,{...sources,cwacFinance:'https://example.com/changed.pdf'}).verified.some(o=>o.id==='cwac-finance-121726'), false));
test(() => assert.equal(opportunityIsVerified(opportunities.find(o=>o.id==='council-write-standing'),now,discoverySources,{...sources,cwacFinance:'https://example.com/changed.pdf'}), true));
test(() => assert.equal(opportunities.find(o=>o.id==='council-write-standing').kind,'written-guidance'));
test(() => assert.equal(opportunities.find(o=>o.id==='lac-012027').status,'watch'));
test(() => assert.equal(opportunities.find(o=>o.id==='cwac-main-watch').status,'watch'));
test(() => assert.equal(opportunityIsVerified(opportunities.find(o=>o.id==='cces-retreat-121226'),now),false));
test(() => assert.equal(opportunityIsVerified(opportunities.find(o=>o.id==='council-meeting-watch'),now),false));
test(() => assert.equal(opportunityIsVerified(opportunities.find(o=>o.id==='pc-cancel-121626'),now),false));
test(() => assert.equal(opportunities.some(o=>o.id==='council-write-standing'&&o.kind==='speak'),false));
test(() => assert.equal(Object.hasOwn(live(saguaroInput).verified[0],'status'), true));

// Relevance must be assessed before access and ranking. These two regression
// cases are deliberately independent of whether the meeting is open.
const financeNotice = opportunities.find(o => o.id === 'cwac-finance-121726');
test(() => assert.equal(relevanceFromAgenda({...financeNotice, concern:'water'}).level, 'no-item'));
test(() => assert.equal(rank({relevance:relevanceFromAgenda({...financeNotice, concern:'water'})}), 2));
test(() => assert.equal(relevanceFromAgenda({...financeNotice, concern:'water'}).items.find(i=>i.number==='8').text, 'CAP Costs'));
test(() => assert.equal(relevanceFromAgenda({...financeNotice, concern:'water'}).items.find(i=>i.number==='8').direct, false));
test(() => assert.equal(relevanceFromAgenda({...financeNotice, concern:'water'}).items.find(i=>i.number==='9').text, 'Call to the Audience'));
test(() => assert.equal(live(waterInput).verified.length, 0));
test(() => assert.equal(live(waterInput).watch.some(o=>o.id==='cwac-finance-121726'), false));
test(() => assert.equal(live(waterInput).watch.some(o=>o.relevance.label==='Direct agenda match'), false));
test(() => assert.equal(live(waterInput).watch[0].relevance.label, 'Body relevant; no matching agenda item found'));
test(() => assert.equal(rank(waterAt('cwac-main-watch')), 2));
// Preserve the verified finance participation route: access checks still pass,
// but relevance is separate and CAP costs is not promoted as a flooding item.
test(() => assert.equal(opportunityIsVerified(financeNotice, now), true));
test(() => assert.equal(financeNotice.deadline, '5:00 p.m. Wednesday, December 16, 2026'));
test(() => assert.equal(financeNotice.email, 'Jessica.rodriguez@tucsonaz.gov'));
test(() => assert.match(financeNotice.how, /before 5:00 p\.m\. Wednesday, December 16, 2026/));
test(() => assert.equal(opportunityIsVerified({...financeNotice, accessBasis:null}, now), false));
test(() => assert.equal(opportunityIsVerified({...financeNotice, accessBasis:{...financeNotice.accessBasis, quote:'Teams link only'}}, now), false));
test(() => assert.equal(opportunityIsVerified({...financeNotice, accessBasis:{...financeNotice.accessBasis, href:'councilGuide'}}, now), false));
test(() => assert.equal(findOpportunities(waterInput,'Tucson, AZ',now,discoverySources,{...sources,cwacFinance:'https://example.com/changed.pdf'}).watch.some(o=>o.id==='cwac-finance-121726'), false));
test(() => assert.equal(live('I want to protect saguaros in Tucson').verified[0].relevance.level, 'direct'));
test(() => assert.equal(live('I want to protect saguaros in Tucson').verified[0].relevance.items[0].number, '3.A'));
test(() => assert.equal(live('I want to protect saguaros in Tucson').verified[0].relevance.items[0].url, sources.lacAgenda));
test(() => assert.equal(live('I want to protect saguaros in Tucson').verified[0].relevance.items[0].page, 1));
test(() => assert.equal(live('I want to protect saguaros in Tucson').verified[0].relevance.items.find(i=>i.number==='5').direct, false));
test(() => assert.equal(live('I want to protect saguaros in Tucson').verified[1].relevance.level, 'general-feedback'));
test(() => assert.equal(live('I want to protect saguaros in Tucson').verified[1].relevance.label, 'General feedback only'));
test(() => assert.equal(live('I want to protect saguaros in Tucson').verified[1].relevance.items.length, 0));
test(() => assert.ok(rank(live('I want to protect saguaros in Tucson').verified[0]) < rank(live('I want to protect saguaros in Tucson').verified[1])));
test(() => assert.equal(live('I want to protect saguaros in Tucson').watch[0].relevance.label, 'Body relevant; no matching agenda item found'));
test(() => assert.equal(live('I want to protect saguaros in Tucson').watch[0].relevance.level, 'body-only'));
test(() => assert.equal(live('I want to protect saguaros in Tucson').watch[0].relevance.items.length, 0));
test(() => assert.equal(live(saguaroInput).verified[0].roles.advises.includes('Landscape Advisory Committee'), true));
test(() => assert.equal(live(saguaroInput).verified[0].roles.accepts.includes('item 5'), true));
test(() => assert.equal(live(saguaroInput).verified[0].roles.decides.includes('Not established'), true));
test(() => assert.equal(live(saguaroInput).verified[1].roles.accepts.includes('City Clerk'), true));
test(() => assert.equal(live(saguaroInput).verified[1].roles.decides.includes('Mayor and Council'), true));
test(() => assert.equal(financeNotice.roles.advises.includes('water capital-improvement-program planning'), true));
test(() => assert.equal(financeNotice.roles.accepts.includes('meeting administrator'), true));
test(() => assert.equal(financeNotice.roles.accepts.includes('does not establish whether'), true));
test(() => assert.equal(financeNotice.roles.decides.includes('Not established'), true));
test(() => assert.equal(live(climateInput).watch[0].relevance.level, 'no-item'));
test(() => assert.equal(live(climateInput).watch[0].relevance.items.some(i=>i.direct), false));
test(() => assert.equal(live('I want more housing development in Tucson').watch[0].relevance.label, 'Body relevant; no matching agenda item found'));
// Ranking is explicit when two results are passed to it in reverse order.
const directTest={relevance:{level:'direct'}}, generalTest={relevance:{level:'general-feedback'}};
test(() => assert.equal([generalTest,directTest].sort((a,b)=>opportunityRank(a)-opportunityRank(b))[0],directTest));

console.log(`${checks} logic checks passed`);
const {agendaWorksheet,caseWorksheet,buildComment}=box.module.exports;
const worksheetDate='2026-12-16';
const nativeResults=findOpportunities('Where can I weigh in on Tucson’s native plant list?','Tucson, AZ',worksheetDate);
const nativeAgenda=nativeResults.verified.find(o=>o.id==='lac-121626');
const nativeWorksheet=agendaWorksheet(nativeAgenda);
assert.match(nativeWorksheet.reference,/3\.A.*Plant List/);
assert.match(nativeWorksheet.request,/recommend to Mayor and Council/);
assert.match(nativeWorksheet.caveat,/time permitting/);
assert.equal(nativeWorksheet.agenda,sources.lacAgenda);
assert.equal(agendaWorksheet({...nativeAgenda,status:'cancelled'}),null);
assert.equal(agendaWorksheet({...nativeAgenda,relevance:{items:[]}}),null);
assert.equal(agendaWorksheet({...nativeAgenda,accessBasis:{kind:'view-only'}}),null);
assert.equal(findOpportunities('native plants','Tucson, AZ','2026-12-18').verified.length,0);
assert.equal(findOpportunities('water and flooding','Tucson, AZ',worksheetDate).verified.filter(agendaWorksheet).length,0);
assert.equal(findOpportunities('CAP costs','Tucson, AZ',worksheetDate).verified.filter(agendaWorksheet).length,0);
assert.equal(buildComment(nativeWorksheet,['one',' ','three']),'');
assert.match(buildComment(nativeWorksheet,[' I live here. ','My street has very little shade.','Please review the list with residents.']),/agenda item 3\.A[\s\S]*I live here\.\n\nMy street/);
const desertProject=developmentSample.find(p=>p.id==='desert-springs');
const desertProcess=desertProject.processes.find(p=>p.id==='desert-rezoning');
const desertWrite=desertProcess.routes.find(r=>r.id==='ze-write');
assert.match(caseWorksheet(desertProject,desertProcess,desertWrite).reference,/TP-ENT-1026-00015/);
assert.equal(caseWorksheet(desertProject,desertProcess,desertWrite).format,'Written comment');
assert.equal(caseWorksheet(desertProject,desertProcess,{...desertWrite,basis:'standing-guidance'}),null);
console.log('15 worksheet logic checks passed');
