"""Build the edit and mobile caption pages from the supplied transcript and WAV."""
import json, re, unicodedata, wave
from pathlib import Path
from fontTools.ttLib import TTFont
import numpy as np

here=Path(__file__).resolve().parent
media=here.parents[1]/'public'/'creative-139'
meta=json.loads((media/'narration.json').read_text(encoding='utf8'))
def save(file,obj):
    (here/file).write_text(unicodedata.normalize('NFC',json.dumps(obj,ensure_ascii=False,indent=2))+'\n',encoding='utf8')
n=meta['duration_frames']
fps=meta['fps']
with wave.open(str(media/'narration.wav')) as wav:
    samples=np.frombuffer(wav.readframes(wav.getnframes()),dtype='<i2').astype(float)
    rms=np.sqrt(np.mean(samples.reshape(-1,wav.getframerate()//100)**2,axis=1))
text=unicodedata.normalize('NFC',meta['narration'])
clauses=re.split('(?<=[.?,:]) ',text)
starts=[0,3.16,4.17,4.98,8.70,11.97,16.04,20.08,23.48,29.74,
34.12,37.96,42.57,43.61,51.21,54.82,57.82,61.4,63.88,70.11,
78.47,80.35,83.76,88.30,95.1,101.30,105.66,107.72,114.98,118.35,
121.31,128.77,132.13,137.89,143.23,147.34,154.11,158.22,166.14,169.62,
176.97,183.8,186.32,190.62,194.15,196.95,200.49,205.92,210.11,213.88,
222.41,224.33,227.48,232.01,235.53,242.99,247.7,254.76,258.29,261.26,
264.75,272.87,277.04,279.99,283.36,286.8,291.58,295.36,302.2,309.37,
312.03,317.43,322.36,327.59]
font=TTFont('C:/Windows/Fonts/arialbd.ttf')
cmap=font.getBestCmap()
weak=set('một về của bằng những các từng đang và trong hay khi giữa là cho đã sự với vào từ mà để có hoặc'.split())
from functools import cache
@cache
def width(s):
    return sum(font['hmtx'][cmap[ord(c)]][0]*35/font['head'].unitsPerEm if ord(c) in cmap else 36 for c in s)
def layout(words):
    line=' '.join(words)
    if width(line)<=552: return line,0
    opts=[]
    for i in range(1,len(words)):
        a,b=' '.join(words[:i]),' '.join(words[i:])
        x,y=width(a),width(b)
        if max(x,y)<=552: opts.append((abs(x-y)/165+(.85 if words[i-1] in weak else 0),a+'\n'+b))
    if not opts:return '',999
    cost,s=min(opts)
    return s,cost
def split(words):
    best={len(words):(0,[])}
    for i in reversed(range(len(words))):
        opts=[]
        for j in range(i+1,min(i+12,len(words))+1):
            l,c=layout(words[i:j])
            if l:
                loss=c+3+((j-i-8)/3)**2+(2 if j<len(words) and words[j-1] in weak else 0)
                opts.append((loss+best[j][0],[l]+best[j][1]))
        best[i]=min(opts)
    return best[0][1]
def weight(w):
    return {'Anemoia':3.2,'1920':5.5,'1960':5.5,'XIX':2,'Margaret':2.4,'Paris':2,'poignancy':2.6,'đã发生过':2}.get(w.strip('.,:?'),.79+.055*len(w))
captions=[]
def stamp(t):return round(round(t*fps)*1000/fps)
breaks=[i for i in range(len(starts)) if i not in (1,3,13)]
for i,j in zip(breaks,breaks[1:]):
    words=' '.join(clauses[i:j]).split()
    a,b=starts[i],starts[j]
    end=(np.flatnonzero(rms[:round(b*100)-5]>310)[-1]+1)/100
    pages=split(words)
    t=a
    count=0
    for page in pages:
        count+=len(page.split())
        estimate=a+(end-a)*sum(map(weight,words[:count]))/sum(map(weight,words))
        u=round(estimate*100)
        k=min(range(u-20,min(len(rms)-2,u+21)),key=lambda x:abs(x-u)/15+min(2,rms[x-2:x+2].mean()/470))
        next_t=b if count==len(words) else k/100
        captions.append(dict(text=(' ' if captions else '')+page,startMs=stamp(t),endMs=stamp(next_t),timestampMs=None,confidence=None))
        t=next_t
assert ' '.join(''.join(p['text'] for p in captions).split())==text
save('captions.json',captions)

directions="""#A time before us|Introduce longing as an open question|eye to aperture
iris|0|Extreme close-up|The horizon inside an eye|indigo lashes on cream stock|The lid opens and reveals a sailing boat inside the iris
name|2|Type and negative space|Anemoia|a coral sun over a dark tide|The reflection breaks the letters into strips of light
age|4|Portrait in profile|A silhouette with silver hair|a daylit ochre wall|A second profile slips out of register as light crosses both
#Impossible coast|Enter an explicitly imaginary postcard|wave to curtain
beach|6|Wide panorama|Striped parasol and empty chair|an invented coast with a distant tower|Wind moves the canopy and swallows cross the horizon
wind|7|Low shore POV|A curling breaker|bands of turquoise water|Foam advances diagonally over a small shell
motor|8|Lateral tracking|A red touring car|the sea road|Spoked wheels carry the car past lamps and into mist
room|9|Interior wide|A seated figure facing the sea|high apartment window|The window darkens and gauze draws in from the right
door|10|Reverse view|A glowing doorway|a long blue corridor|The sunlit slit narrows to a line
#An interior geography|Let present and imagined memories share the same space|wax to rose
dial|11|Macro|An old watch|a sloping desktop|Hands sweep back and the face loses its hour marks
sands|12|Cutaway|An hourglass with two horizons|a teal void|Sand drains into a miniature landscape
spool|14|Top view|Spools and an unwinding strand|warm paper|Thread curves from one hub to another and draws a coastline
border|16|Double exposure|Two banks of a river|overlapping hills|Two skylines exchange places across a rising tide
cake|17|Still life|A single birthday candle|a dark dining room|The flame goes out and a ribbon of smoke rises
rose|18|Botanical close-up|A red rose|garden trellis|Layered petals unfurl and one sails free
garden|18.13|Long perspective|An avenue of clipped trees|a garden at dusk|Passing hedges disclose a fountain and a pair of birds
#Margaret as a story|Mark the anecdote as unverified and stage it in paper|stage to countryside
book|19|Overhead|A closed storybook|scattered sheets on walnut|A cover swings away to a question mark and a name
cameo|20|Cameo portrait|An imagined Margaret|a gilded oval on blue cloth|Side light reveals the face then the portrait fades
stage|22|Toy theatre|A paper city|crimson curtains|Curtains part over a miniature city and a tricolour
chess|23|Low angle|Opposing chess pieces|vanishing checkerboard|A king leans and topples between two ranks
farm|24|Landscape|A farmhouse in rolling fields|wheat and evening sun|A flock leaves the roof as the foreground passes
steam|25|Industrial panorama|A flywheel and stacks|smoke against apricot sky|A piston turns and steam covers the chimneys
#Filling an absence|Trace how fragments can suggest a whole without depicting clinical mechanisms|lines become film
torn|26|Collage|Separated scraps of a city|a dark worktable|Irregular torn pieces slide into place leaving a pale gap
fill|27.12|Macro insert|A blank cutout|paper over brickwork|An ink drawing grows across the missing section
loom|29|Overhead diagram|A shuttle|parallel warp threads|The shuttle crosses and lays a contrasting thread
links|30.9|Constellation|A flame, a shell and a rose|a night sky|Connections bypass a straight row of ticks to join three objects
tiles|31|Exploded view|Loose ceramic tiles|a green tiled floor|Pieces spin toward a vacant diamond
mosaic|32.9|Full frame mosaic|A sun in broken glass|grouted blue tiles|A missing central shard settles and sunlight spreads
#A memory or an invention|Move from a concrete event into an imagined scene|projector cut
film|33|Diagonal contact strip|Two film negatives|a light table|Sprocket holes feed past and a loupe isolates a frame
photo|34|Snapshot|A bicycle by a wall|a quiet summer street|A white exposure clears to reveal a parked bicycle
flight|35|Surreal wide|The bicycle in the sky|clouds over roofs|Wheels turn and the bicycle lifts into the clouds
beam|36|Projection booth|Twin reels|darkness and dust|A cone of light widens into the next question
#An unanswered question|Show the gap between storytelling and evidence|paper folds into a mirror
chairs|37|Two shot|Two empty chairs|a pool of lamplight|Alternating light falls across an empty conversation
marks|37.19|Kinetic lettering|An oversized question mark|a dark typesetter tray|Small question marks accumulate into a larger one
scroll|39|Paper panorama|A city drawn in ink|an unrolling scroll|An illustrated street extends across an empty page
quill|40|Close detail|An ink nib|a field of ruled lines|The nib draws a winding river across the rules
blot|41|Graphic cut|A drop of ink|cream paper|A spreading bloom obscures the grid
#Who is remembering|Enter a gallery of imagined identities|mirror to theatre
mirror|42|Over the shoulder|A profile reflected in glass|an arched dressing mirror|The reflection changes colour and looks into a sunset
train|43|Passenger POV|Passing fields|a railway carriage|Telegraph poles race past slower distant houses
rails|45|One point perspective|Two diverging tracks|mist and pines|Sleepers pass under the viewer as the tracks separate
album|46|Overhead montage|An open album|a blue writing desk|A landscape print slips under photo corners beside a portrait
masks|47|Theatrical close-up|A painted mask|a dark backstage space|A second mask rises behind the first
cast|48|Shadow play|A line of silhouettes|a backlit fabric screen|Successive profiles take the stage at different depths
lamp|49|Bedside still life|An amber reading lamp|a dark wall with framed images|The beam narrows and one picture remains lit
#Two layers of paint|Show the real and imagined planes visibly combining|paint to water
sheets|50|Oblique cutaway|Two transparent sheets|a midnight workbench|Floating prints separate to expose the image beneath
street|52|Street level|Wet paving and lit windows|a rainy street|Reflections shimmer as rain passes through a streetlight
paint|53|Brush reveal|A golden garden|the rainwashed street|Broad strokes of sunset replace the rain
union|54|Moving split view|The street and garden|a luminous circular lens|The lens moves across the street and opens onto the garden
pool|55|Reflection|A moon in water|a reed lined pond|A falling petal disturbs the moon
empty|56|Negative space|A vacant silhouette|a field of wildflowers|Flowers appear through the absent figure
#What remains|Translate a story into light and traces|traces to night
seed|57|Underground section|A seed and roots|dark umber earth|Roots branch below while a stem rises
tree|59|Low angle|A spreading tree|evening hillside|The crown fills with leaves then releases a handful
record|60|Macro|A record and stylus|a turntable|A groove catches the light and a tonearm settles
song|60.15|Ribbon drawing|A musical phrase|the open sky|The staff curves into a flock of birds
frame|61|Through a frame|A gilt rectangle|a boundless sea|The framed sky drifts out of alignment with the real horizon
seen|62|Diptych|A clear and a hazy sail|two adjacent coastlines|The visible boat fades as the absent one gains colour
#A light to keep|Give the closing reflection a quiet place without making health promises|beacon to envelope
light|64|Night exterior|A lighthouse|a rugged cliff at night|A beam passes over a tiny boat
boat|65|Water level|A drifting sailboat|night swell|The hull rides two swells toward a patch of light
home|66|Distant view|One lit window|a hillside village|Lights turn on along the path home
tea|67|Table detail|Two cups of tea|a warmly lit kitchen|Crossing steam curls meet above the cups
cord|68|Street elevation|A clothesline between windows|a twilight courtyard|A note travels on a cord as both windows glow
#Return address|Leave the viewer with a question and a keepsake|hold the last trace
ask|69|Graphic question|A handwritten invitation|an open envelope|The question emerges from the envelope
build|70|Paper construction|A pop-up town|an unfolded card|Houses fan up along a crease
keep|71|Overhead detail|A pressed rose|a folded letter|The letter closes around a single petal
post|72|Wide farewell|A paper boat carrying the petal|dawn on the opening sea|The folded note sails away under a final question"""
scenes=[]
allshots=[]
for row in directions.splitlines():
    if row.startswith('#'):
        title,goal,join=row[1:].split('|')
        scenes.append(dict(id='scene-%02d'%(len(scenes)+1),title=title,visual_goal=goal,transition=join,shots=[]))
    else:
        key,cue,kind,focus,place,action=row.split('|')
        i,_,w=cue.partition('.')
        i=int(i)
        offset=len(' '.join(clauses[:i]).split())+int(w or 0)
        time=starts[i] if not w else starts[i]+(starts[i+1]-starts[i]-.4)*int(w)/len(clauses[i].split())
        s=dict(id=key,start_frame=round(time*fps),offset=offset,shot_type=kind,focal_subject=focus,background=place,visual_action=action)
        scenes[-1]['shots'].append(s)
        allshots.append(s)
for s,nxt in zip(allshots,allshots[1:]+[dict(start_frame=n,offset=len(text.split()))]):
    s['end_frame']=nxt['start_frame']
    s['narration_cue']=' '.join(text.split()[s.pop('offset'):nxt['offset']])
for scene in scenes:
    ss=scene['shots']
    scene.update(start_frame=ss[0]['start_frame'],end_frame=ss[-1]['end_frame'],narration_excerpt=' '.join(s['narration_cue'] for s in ss))
save('visual-plan.json',dict(timing_method='estimated',duration_frames=n,fps=fps,art_direction=dict(
    concept='A postcard mailed from a time we never lived. Stage the unverified anecdotes as fiction.',
    palette=['midnight ink','vermilion','aged cream','sea glass','honey'],
    graphic_language='Layered linocut landscapes, optical tricks, paper theatre and italic serif lettering',
    recurring_motifs=['a boat in the iris becomes a folded letter','a rose becomes a single pressed petal'],
    rhythm='Quick sensory details, measured mechanical gestures, a slow dawn return'),scenes=scenes))
print(len(captions),len(allshots),min(p['endMs']-p['startMs'] for p in captions))
print(' '.join(s['id']+str(round((s['end_frame']-s['start_frame'])/30,1)) for s in allshots))
