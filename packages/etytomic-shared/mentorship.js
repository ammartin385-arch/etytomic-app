// Shared by the website and iPhone app. Change report content here only.
export function createMentorReporting(guidanceProvider=null){
const categories=[['Spirit',['Connection to God','Conviction','Desire for Righteousness','Surrender']],['Soul',['Thought Life','Emotional Stability','Identity and Humility','Relationships']],['Body',['Physical Health','Discipline','Self-Control']]];
function mentorReport(row){
 if(!row)throw Error('Choose a completed assessment.');
 const snapshot=row.score_snapshot||row.scoreSnapshot||row;
 const result={created_at:row.created_at||row.dateCompleted||row.timestamp,total:snapshot.total??snapshot.overallScore,resistance:snapshot.resistance,spirit:snapshot.spirit??snapshot.spiritAvg,soul:snapshot.soul??snapshot.soulAvg,body:snapshot.body??snapshot.bodyAvg};
 const date=new Date(result.created_at);
 if(!Number.isFinite(+date))throw Error('This assessment date is unavailable.');
 const scores=[['Alignment',result.total],['Resistance',result.resistance],['Spirit',result.spirit],['Soul',result.soul],['Body',result.body]];
 if(scores.some(([,value])=>!Number.isFinite(value)||value<0||value>10))throw Error('This assessment has invalid scores.');
 const source=snapshot.subScores||snapshot.subscores||row.subScores||row.subscores||{};
 const items=categories.flatMap(([domain,names])=>names.filter(name=>Number.isFinite(source[name])&&source[name]>=0&&source[name]<=10).map(name=>({name,domain,category:domain.toLowerCase(),score:source[name]})));
 const ordered=[...items].sort((a,b)=>a.score-b.score);
 const domains=[['Spirit',result.spirit],['Soul',result.soul],['Body',result.body]].sort((a,b)=>a[1]-b[1]);
 const lowest=ordered[0],highest=ordered.at(-1);
 const aligned=result.total>=7?'High Alignment':result.total>=4?'Moderate Alignment':'Low Alignment';
 const resistance=result.resistance<=3?'Low Resistance':result.resistance<=6?'Moderate Resistance':'High Resistance';
 const lines=['Etytomic Alignment Assessment','Clarity • Alignment • Growth',`Assessment: ${date.toISOString().slice(0,10)}`,'','PURPOSE','I’m sharing this report for Christ-centered mentorship, prayer, and reflection. Please use it as a conversation starter and ask how these patterns show up in my life.','','SCORE OVERVIEW',...scores.map(([name,value])=>`${name}: ${value.toFixed(1)} / 10`),'',`Alignment: ${aligned}. Higher alignment scores reflect stronger self-reported alignment in this framework.`,`Resistance: ${resistance}. Resistance is 10 minus alignment, not a separate assessment or an additional finding.`,'Alignment bands: below 4 Low; 4 to below 7 Moderate; 7 to 10 High. Resistance bands: 0 to 3 Low; above 3 to 6 Moderate; above 6 to 10 High.','','WHAT THE DOMAINS MEAN','Spirit — connection with God, conviction, desire for righteousness, and surrender.','Soul — thought life, emotional stability, identity and humility, and relationships.','Body — physical health, discipline, and self-control.','Overall alignment uses Etytomic’s existing weighting: Spirit 50%, Soul 30%, Body 20%. This reflects the framework’s God-centered foundation.','','STRENGTHS & GROWTH',`Strongest domain: ${domains.at(-1)[0]} (${domains.at(-1)[1].toFixed(1)} / 10).`,`Domain for attention: ${domains[0][0]} (${domains[0][1].toFixed(1)} / 10).`];
 if(domains[0][1]===domains.at(-1)[1])lines.push('All three domains are tied; choose a focus together rather than treating one as weaker.');
 if(items.length){
  const strengths=items.filter(item=>item.score===highest.score),growth=items.filter(item=>item.score===lowest.score);
  lines.push(`Highest category score: ${strengths.map(item=>item.name).join(', ')} (${highest.score.toFixed(1)} / 10).`,`Lowest category score: ${growth.map(item=>item.name).join(', ')} (${lowest.score.toFixed(1)} / 10).`);
  if(highest.score===lowest.score)lines.push('All available categories are tied. No single category stands out.');
  lines.push('','CATEGORY BREAKDOWN');
  for(const [domain] of categories){lines.push(domain);for(const item of items.filter(item=>item.domain===domain))lines.push(`  ${item.name}: ${item.score.toFixed(1)} / 10`);}
  if(items.length<11)lines.push('Some category scores were not saved with this assessment. Missing scores are not inferred.');
 }else lines.push('Detailed category scores were not saved with this assessment. The report uses only the available domain scores.');
 if(items.length===11&&guidanceProvider){
  const subResults={lowest,highest,subScores:Object.fromEntries(items.map(item=>[item.name,item.score]))};
  const guidance=guidanceProvider(result,subResults);
  if(guidance){lines.push('','ETYTOMIC GROWTH GUIDANCE',guidance.alignmentSummary,`Growth focus: ${guidance.growthFocus}`,`Resistance pattern to explore: ${guidance.resistanceInsight}`,'','BEATITUDE & SCRIPTURE',`Theme: ${guidance.beatitudeThemeTitle}`,guidance.beatitudeScriptureReference,`Connection: ${guidance.beatitudeConnection||guidance.beatitudeMeaning}`,'','ONE FAITHFUL NEXT STEP',guidance.suggestedNextStep,'','FOR OUR CONVERSATION',guidance.biblicalReflectionQuestion||'Where is God inviting a faithful response in this growth area?');}
 }
 lines.push('','MENTOR CONVERSATION & FOLLOW-UP','1. Which parts of this report fit my experience? Where does it need context?','2. How is my strongest area supporting others, and where could it hide a struggle?','3. What does the growth area look like in one real situation this week?','4. What Scripture, prayer, and one practical step can we agree on together?','5. Choose a follow-up date. Ask what changed, what was difficult, and what support would help.','','READ WITH CARE','This is one self-reported assessment, not a complete picture of a person. A lowest score is a relative focus, not proof of failure. No trend is inferred from this single assessment.','These scores are a reflective spiritual growth tool, not a diagnosis or a measure of worth, standing with God, or spiritual maturity.','','SHARING SCOPE','This is a selected report snapshot, not ongoing account access. Individual answers, journal entries, account identifiers, and full history are excluded. Future assessments are not shared automatically.');
 return lines.filter(line=>line!==undefined&&line!==null).join('\n');
}
function mentorEmail({email,row,premium,consent}){
 if(!premium)throw Error('Mentor sharing requires an active Premium account.');
 if(!consent)throw Error('Confirm that you want to share these scores.');
 const address=email.trim();
 if(address.length>254||! /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,}$/.test(address))throw Error('Enter one valid mentor email address.');
 return `mailto:${encodeURIComponent(address)}?subject=${encodeURIComponent('My Etytomic alignment results')}&body=${encodeURIComponent(mentorReport(row))}`;
}

return {mentorReport,mentorEmail};
}

export function createMentorGuidance({generateDynamicGrowthGuidance,getBeatitudeAlignmentTheme,BeatitudeThemes}){
 return (results,subResults)=>{
  const guidance=generateDynamicGrowthGuidance({results,subResults,beatitudeTheme:getBeatitudeAlignmentTheme(results,subResults),history:[]});
  const theme=Object.values(BeatitudeThemes).find(item=>item.title===guidance.beatitudeThemeTitle);
  return {...guidance,beatitudeScriptureReference:theme?.scriptureReference||(guidance.beatitudeThemeTitle==='Those who mourn'?'Matthew 5:4':null)};
 };
}
