// English copy. es.mjs has the same shape.
export default {
 lang:'en', dir:'', locale:'en-US', toolsSlug:'tools/', trackedPrefix:'website-',
 headline:'headline.svg', qr:'qr.svg', trainersImage:'trainers.webp',
 video:'pushuplock.mp4', poster:'poster.jpg', social:'social.jpg', stepImages:['locked.jpg','reps.jpg','unlocked.jpg'],
 ui:{
  switchTo:'Español', skip:'Skip to content', mainNav:'Main', menu:'Navigation menu',
  how:'How it works', bootcamp:'Bootcamp', tools:'Free tools', blog:'Blog', faq:'FAQ', guides:'Guides',
  downloadFree:'Download free', storeSmall:'Download on the', storeLabel:'Download PushUpLock on the App Store', android:'Android', androidWhen:'Coming Q1 2027',
  qrTitle:'On a computer?', qrText:'Scan with your iPhone camera to download.', qrAlt:'QR code to download PushUpLock on the App Store',
  lastTitle:'Reps before <em>scrolls.</em>', lastText:'Build a daily push-up habit with PushUpLock for iPhone.',
  privacy:'App privacy', terms:'Terms', support:'Support',
  socialAlt:'PushUpLock — Lock your apps until you do push-ups',
  allTools:'← All workout tools', noscript:'Enable JavaScript to use this tool. The method and example are below.', reset:'Reset',
  local:'Your entries stay in this tab. These tools don’t send or store your inputs.', next:'Try next',
  back:'← Blog', by:'By', published:'Published', trainersAlt:'The Bootcamp trainers: Sarge, Gunny, Grizz, Toro, Bertha, Pops, Tank, Boris, Chuy and Sensei',
  playPreview:'Play app preview', faqHeading:'FAQ'
 },
 home:{
  title:'PushUpLock — Lock Apps Until You Do Push-Ups | iPhone App',
  desc:'PushUpLock is an iPhone app blocker that counts your push-ups and unlocks apps when you hit your goal. Track streaks, play Bootcamp and try free workout tools.',
  h1:'Lock your apps until you do push-ups.',
  ratings:'1.5K App Store ratings',
  pitch:'Turn screen time into strength. Set a daily goal and let PushUpLock count your reps before you scroll.',
  videoLabel:'The app lock screen prompts you to do push-ups. PushUpLock counts reps in a standard workout, shows the lock screen again, then tracks a Bootcamp set.',
  benefits:['Auto rep counting','Daily streaks','Bootcamp Mode','On-device tracking'],
  howTitle:'How it <em>works</em>',
  steps:[
   ['Set your lock','Pick your lock time and rep goal. Keep essentials available with Always Allowed in Screen Time.','A blocked app showing the PushUpLock reminder to do push-ups'],
   ['Get your reps in','Prop up your iPhone and the camera counts your push-ups. Want a challenge? Try Bootcamp Mode with Pro.','PushUpLock counting push-ups with the iPhone camera during a workout'],
   ['Unlock your apps','Hit your goal and your apps open up until the next scheduled lock. Watch your streak grow and climb the ranks.','PushUpLock showing 10 out of 10 push-ups and apps unlocked']],
  bootcampLink:'See Bootcamp Mode',
  reviewsTitle:'What people <em>say</em>',
  reviewsText:'5-star reviews from the App Store.', reviewsLink:'See PushUpLock on the App Store',
  toolsTitle:'Free push-up <em>tools</em>', toolsText:'Plan a set or run a workout right here. No account or download needed.', toolsMore:n=>`Explore all ${n} free workout tools`
 },
 // Real App Store reviews, in the reviewer's own words. Trim whole sentences only. Update es.mjs to match.
 reviews:[
  ['Best Accountability Partner','50 pushups before doomscrolling. Worth it! Me and the kids use it.','ctw82'],
  ['Life Changing','I have lost 2 hours of screen time each day! I love this app','Johnny malkatact'],
  ['Love it','I love how every morning it gives you a notification and it counts for you and it is pushing me and I just love it','Dunlap Leah'],
  ['Cool app','I liked the app because it made me do something active before I could use any app on my phone.','Dugh35'],
  ['This app is bettering myself','This app makes me do pushups to unlock my other apps and I want to become stronger','Amari Stone'],
  ['Very good','I’ve notice a difference and got a lot stronger by day 90 I’m 2 days away from 200 now👍','Play this game!!!!!!!!!!!!']
 ],
 toolsPage:{title:'13 Free Workout Tools, Push-Up Calculators & Timers | PushUpLock',desc:'Use free workout calculators, push-up timers, a rep counter and strength tools. Plan sets, estimate calories and track pace in your browser.',h1:'Free workout <em>tools</em>',text:'Plan your reps, time a session or check your numbers. Everything runs in your browser.',groups:['Push-ups','Workout timing','Strength training','Running']},
 toolTitle:n=>'Free '+n+' | PushUpLock',
 blogPage:{title:'PushUpLock Blog | Push-Ups and Screen Time',desc:'Tips and guides from PushUpLock for doing push-ups every day and scrolling less.',h1:'PushUpLock <em>Blog</em>',text:'Tips for doing push-ups every day and scrolling less.',articles:'Articles',guides:'Guides and comparisons',more:'Explore free workout tools'},
 featureList:['Screen Time app blocking','Automatic push-up counting','Streak and level tracking','Bootcamp Mode (Pro)'],
 qa:[
 ['How does PushUpLock block apps on iPhone?', 'Give PushUpLock Screen Time permission and set a lock time. PushUpLock blocks apps across categories until you finish your set. To keep essential apps available, add them to Always Allowed in your iPhone’s Screen Time settings. Some apps, including Safari, aren’t covered.'],
 ['How many push-ups do I need to do?', 'You set your own goal. For example, pick 10 push-ups and a 7 AM lock. Once you finish those 10 reps, your apps stay open until the next scheduled lock. You can even finish your first set before the lock starts.'],
 ['Is PushUpLock free?', 'Yes. The free iPhone app includes automatic rep counting and one daily lock time. PushUpLock Pro gives you up to 10 lock times per day plus Bootcamp Mode. Each scheduled lock calls for a new set.'],
 ['What happens to the camera feed?', 'PushUpLock counts reps by analyzing live camera frames on your iPhone. The rep counter doesn’t save or upload a workout video. Your workout history includes rep counts. You can separately choose to take and save a progress photo.'],
 ['What is Bootcamp Mode?', 'Bootcamp Mode is part of PushUpLock Pro. It turns push-ups into a rhythm game. A trainer calls out down, up and hold. Follow the cues to keep your health and finish the set. If you run out of health before reaching your goal, your apps stay locked.'],
 ['Can I skip a day?', 'Yes. Choose Skip Today and follow the prompt to unlock your apps for the rest of the day. You can also turn off blocking in settings.'],
 ['Which phones support PushUpLock?', 'PushUpLock is available for iPhone with iOS 18 or later, in English and Spanish. Android is coming in Q1 2027.']
],
 // key, URL, title, summary, fields, submit label, question, explanation, related key
 // Fields: label|default|min|max|step, or label|default|value:label;value:label.
 items:[
 ['push-up-calculator','push-up-calculator','Push-up set calculator','Split a push-up goal across sets, check off your reps and take the plan into the timer.','Total push-ups|50|1|5000,Number of sets|5|1|50','Build my sets','How do I split my push-ups into sets?','Divide your target by the number of sets. Put one extra rep in each of the first few sets until the remainder is gone. For 32 push-ups in three sets, that gives you 11, 11 and 10. Choose at least one rep per set.','push-up-timer'],
 ['push-up-timer','push-up-timer','Push-up interval timer','Time your sets and rest breaks. Set the number of rounds, then start a hands-free countdown.','Rounds|5|1|50,Work (seconds)|30|1|600,Rest (seconds)|45|0|600','Start timer','How long is an interval workout?','Each round includes one work period. Only the gaps between rounds include rest. Five rounds of 30 seconds with 45 seconds between rounds take 5 minutes and 30 seconds. Keep the timer visible while you train.','push-up-calculator'],
 ['push-up-calories','push-up-calories','Push-up calories burned calculator','Estimate calories burned doing push-ups or other bodyweight exercises. For adults aged 19–59.','Body weight|70|25|350|0.1,Weight unit|kg|kg:Kilograms (kg);lb:Pounds (lb),Active minutes|5|0.1|180|0.1,Activity and effort|3.8|3.8:Push-ups · moderate;7.5:Push-ups · vigorous;3:Bodyweight exercises · general;6:Bodyweight circuit;2.8:Light core work · plank','Estimate calories','How many calories do push-ups burn?',`For a rough estimate of total energy used during exercise, multiply the effort in METs by body weight in kilograms and active time in hours. A MET is a unit of energy use relative to rest. Five active minutes of moderate push-ups at 70 kg is about 22 kcal (3.8 × 70 × 5 ÷ 60). This includes the energy you would use at rest.</p><p>Exclude breaks. Rep count alone doesn’t tell you how long you worked. Pace, technique and individual differences affect the result. This estimate uses adult averages and isn’t designed for teens or for setting food targets.</p><p>Source — <a href="https://pacompendium.com/conditioning-exercise/">2024 Adult Compendium of Physical Activities</a>. Calisthenics at moderate and vigorous effort use 3.8 and 7.5 METs. General bodyweight exercise uses 3, a bodyweight circuit 6 and light core work 2.8. See the <a href="https://pacompendium.com/adult-compendium/">age range</a> and <a href="https://pacompendium.com/">MET definition</a>.`,'workout-duration'],
 ['push-up-counter','push-up-counter','Push-up rep counter','Tap to count reps, log completed sets and track your running total without turning on a camera.','','Add rep','How do I count without losing my place?','Tap once for each rep or ask a partner to tap. Select Finish set before your next round. Undo removes your last action, including a set saved too early. The count clears when you reload the page. For hands-free counting, try PushUpLock on iPhone.','push-up-timer'],
 ['push-up-tempo','push-up-tempo','Push-up tempo trainer','Follow a visual pace for each push-up. Choose how long to lower, hold and press back up.','Reps|8|1|100,Lower (seconds)|2|1|30,Hold (seconds)|1|0|30,Press (seconds)|1|1|30','Start tempo','What does a 2–1–1 tempo mean?','Each rep has a two-second descent, a one-second pause and a one-second press. That’s four seconds per rep, or 32 seconds for eight. A zero-second hold skips the pause. A three-second lead-in gives you time to get in position.','workout-duration'],
 ['push-up-pyramid','push-up-pyramid','Push-up pyramid calculator','Build a ladder of push-up sets, climb to your peak and work back down. Tick off each set as you finish.','First set (reps)|2|1|100,Increase per set|2|1|50,Steps up (including peak)|5|2|20','Build pyramid','How many reps are in a push-up pyramid?','Start at your first set and add the same increment until the top. Reverse the sequence without repeating the peak. A 2, 4, 6, 4, 2 pyramid totals 18 reps across five sets. Adjust the steps to fit your own pace.','push-up-calculator'],
 ['push-up-challenge','push-up-challenge','Push-up challenge planner','Turn a challenge goal into a list of remaining workouts. Factor in the push-ups you’ve already done.','Goal (reps)|300|1|100000,Reps completed|72|0|100000,Workouts left|12|1|90','Plan remaining reps','How do I plan a monthly push-up challenge?','Count the sessions you actually want to train, leaving out days off. Subtract completed reps from your target and distribute the rest evenly, with spare reps going to the earlier sessions. For example, 300 minus 72 leaves 228, or 19 per workout over 12 sessions.','push-up-calculator'],
 ['emom-timer','emom-timer','EMOM workout timer','Start a new set every minute. Choose a rep target and see how many reps your full session adds up to.','Minutes|10|1|60,Reps per minute|5|1|100','Start EMOM','What does EMOM mean?','Every minute on the minute, start a set. Use any time left in that minute to rest. At five reps a minute for 10 minutes, the planned total is 50. The clock keeps moving independently of your reps. Pause when you need more time.','push-up-timer'],
 ['workout-duration','workout-duration','Workout duration calculator','Estimate how long your sets will take, including rep speed and rest periods.','Sets|4|1|100,Reps per set|12|1|500,Seconds per rep|3|0.5|60|0.5,Rest between sets (seconds)|60|0|900','Calculate time','How much time should I allow for a workout?','Multiply sets by reps and seconds per rep. Add one rest period between consecutive sets. Four sets of 12 at three seconds per rep with three one-minute rests take 5 minutes 24 seconds. Add any warm-up or setup time separately.','push-up-tempo'],
 ['workout-volume','workout-volume','Workout volume calculator','Compare two lifting sessions by total reps and weight moved. Use the same lift and weight unit for both.','First workout · sets|3|1|100,Reps per set|10|1|500,Weight per rep|40|0.1|1000|0.1,Second workout · sets|4|1|100,Reps per set|8|1|500,Weight per rep|40|0.1|1000|0.1,Unit|kg|kg:Kilograms;lb:Pounds','Compare workouts','How is lifting volume calculated?','For straight sets, multiply sets by reps and weight per rep. Three sets of 10 with 40 kg move 1,200 kg. Compare that with 1,280 kg for four sets of eight at 40 kg. Volume describes workload, so differences in technique and difficulty still matter.','lifting-percentages'],
 ['lifting-percentages','lifting-percentages','Lifting percentage calculator','Turn a known one-rep max into a training weight chart with loads rounded to your available increments.','Known max|100|1|1500|0.1,Unit|kg|kg:Kilograms;lb:Pounds,Smallest total increase|2.5|0.1|50|0.1,Target percentage|75|1|100|0.5','Calculate weights','How do I calculate a percentage of my max?','Multiply your known maximum by the percentage divided by 100. For 75% of 90 kg, the result is 67.5 kg. Round to the nearest load increment, counting both sides of your bar. These numbers describe percentages only. Choose loads you can control.','barbell-plates'],
 ['barbell-plates','barbell-plates','Barbell plate calculator','Find the matching plates to put on each side of your bar for a target weight in pounds or kilograms.','Weight system|kg|kg:Kilograms;lb:Pounds,Total target|100|1|1500|0.25,Empty bar weight|20|1|150|0.25','Find my plates','Which plates do I need on each side?','Subtract the bar weight from your target, then divide by two. For 100 kg on a 20 kg bar, each side needs 40 kg. The calculator takes the largest fitting plates first, assumes matching pairs are available and leaves out collars. Metric plates are 25, 20, 15, 10, 5, 2.5 and 1.25 kg. Pound plates are 45, 35, 25, 10, 5 and 2.5 lb.','lifting-percentages'],
 ['running-pace','running-pace','Running pace and splits calculator','Calculate pace per kilometer and mile, speed and cumulative splits from a run distance and finish time.','Distance|5|0.1|100|0.01,Distance unit|km|km:Kilometers;mi:Miles,Minutes|25|0|1440,Seconds|0|0|59','Calculate pace','How do I calculate running pace?','Divide total time by distance. A 25-minute 5K averages five minutes per kilometer, or about 8 minutes 3 seconds per mile. The split table assumes even pacing and includes any partial last segment. One mile is 1.609344 kilometers.','workout-duration']
]
}
