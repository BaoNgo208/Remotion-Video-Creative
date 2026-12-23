from pathlib import Path
import re,json,unicodedata

root=Path(__file__).parent
meta=json.loads((root/'../../public/creative-131/narration.json').read_text('utf8'))
script=meta['narration']
assert script==unicodedata.normalize('NFC',script)
phrases=re.split(r'(?<=[.,?]) ',script)
times=[0,4.8,7.9,11.16,14.84,17.65,20.13,22.35,26.64,34.43,35.27,39.51,42.59,47.58,55.33,58.06,62.71,63.24,66.02,68.24,73.51,76.42,78.34,80.96,83.29,90.46,96.75,100.15,102.59,103.44,109.54,113.1,115.85,118.38,123.22,129.01,134.71,135.5,141.31,146.43]
beats="""0|axis|Introduce apparent motion|Earth and sun|Night wheel|Sun sweeps around Earth
2|atlas|Picture inherited model|Moon and Mars|Parchment|Reveal Moon and Mars on engraved rings
5|fracture|Question model|Broken rings|Midnight|Separate engraved arcs
6|rumour|Question anecdote|Spiral|Star field|Reveal a spiral beneath a skeptical headline
8|ellipse|Explore mathematics|Ellipse|Drafting table|Reveal an ellipse behind a moving planet
9|archive|Signal uncertainty|Loose charts|Wood|Separate sheets
12|lens|Shift to observation|Telescope|Arched window|Follow telescope to star
13|galileo|Look through glass|Banded planet|Eyepiece|Reveal moons
14|depth|Expand field|Clusters|Nebula|Pull back
16|exchange|Change origin|Earth and Sun|Celestial chart|Transfer center
19|eye|Question belief|Earth in iris|Ink sky|Focus on iris
21|summit|View from home|Observer|Mountain ridge|Reveal stars in succession
24|wanderer|Show displacement|Planet|Night chart|Trace successive positions
25|reflection|Explore psychology|Eye|Ink sky|Move reflection
26|self|Locate oneself|Observer|Ridge|Shift rings
28|speck|Convey humility|Earth|Stellar field|Pull back from globe
31|inward|Look closer|Magnifier|Paper|Scan chart
33|open|Reconsider certainty|Broken orbit|Night wheel|Open arcs
34|revision|Test assumptions|Two paths|Paper|Redraw ellipse
35|question|Invite doubt|Question mark|Night sky|Light stars in sequence
36|return|Address viewer|Observer|Ridge|Move focus across sky
38|reply|Invite response|Meteor|Ridge|Streak and settle"""
beats=[b.split('|') for b in beats.splitlines()]
scenes=[]
for i,(j,key,goal,subject,bg,motion) in enumerate(beats):
 j=int(j)
 k=int(beats[i+1][0]) if i+1<len(beats) else len(phrases)
 scenes.append(dict(id=key,start_frame=round(times[j]*30),end_frame=round(times[k]*30),narration_excerpt=' '.join(phrases[j:k]),visual_goal=goal,focal_subject=subject,background=bg,motion=motion,transition='Continuous ridge' if key=='reply' else 'Match dissolve' if i else 'Direct opening'))
class font:
 getlength=lambda s:len(s)*19
caps=[]
for i,s in enumerate(phrases):
 words=s.split()
 cuts=[[7,15],[4],[8],[5],[],[],[],[9],[5,11,18],[],[9],[6],[7,12],[7,17,23],[],[7,12],[],[],[],[7,13],[],[],[],[],[11,16,21],[6,16],[5],[],[],[7,16],[5],[],[],[7,12],[5,11,17],[6,13],[],[7,13,18],[6,14]][i]
 cuts={2:[7],24:[11,16,20],26:[6]}.get(i,cuts)
 bounds=[0,*cuts,len(words)]
 def tick(n):
  t=times[i]+(times[i+1]-times[i]-.32)*n/len(words)
  if n==len(words): t=times[i+1]
  return round(1000*{(8,5):28.78,(8,11):30.46,(12,7):44.62,(13,17):52.04,(15,7):59.92,(19,7):69.93,(24,11):85.96,(24,16):87.47,(25,6):91.6,(25,16):94.42,(29,16):106.75,(33,12):120.89,(34,11):125.81,(35,13):132.02}.get((i,n),t))
 for a,b in zip(bounds,bounds[1:]):
  line=' '.join(words[a:b])
  if font.getlength(line)>550:
   pairs=[(' '.join(words[a:m]),' '.join(words[m:b])) for m in range(a+1,b)]
   line='\n'.join(min(pairs,key=lambda p:max(map(font.getlength,p))))
  # Keep names and compound words together on mobile.
  wrap={8:4,10:5,11:4,12:3,13:3,27:6,29:3,31:4,33:2,41:3,42:5,43:3,47:3,52:3,55:4,59:4,60:6,66:2,71:4}.get(len(caps))
  if wrap:line=chr(32).join(words[a:a+wrap])+chr(10)+chr(32).join(words[a+wrap:b])
  assert max(map(font.getlength,line.splitlines()))<=555,line
  caps.append(dict(text=line,startMs=tick(a),endMs=tick(b),timestampMs=None,confidence=None))
for rows,key in [(caps,'text'),(scenes,'narration_excerpt')]:
 assert ' '.join(' '.join(x[key] for x in rows).split())==script
assert scenes[-1]['end_frame']==meta['duration_frames']
for name,obj in [('visual-plan',dict(timing_method='estimated',duration_frames=4393,scenes=scenes)),('captions',caps)]:
 (root/(name+'.json')).write_text(json.dumps(obj,ensure_ascii=False,indent=2),'utf8')
print(len(caps),len(scenes))
