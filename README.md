# CSE220 Resources — cse220.talhaoabu.com

## Link add / edit
সব link আছে `data.js` এ। `index.html` এ হাত দেওয়ার দরকার নেই।

```js
["yt", "Class এর নাম", Y("youtubeVideoID")]          // YouTube
["pdf", "File এর নাম", D("driveFileID")]               // Drive PDF
["doc", "Doc এর নাম", G("googleDocID")]                // Google Doc
["mp4", "Recording", D("driveFileID"), "p"]            // "p" = Paid Batch badge
["viz", "Visualizer", D("driveFileID")]
["pdf", "আসছে এমন file", null]                         // null = Coming soon
```

- Mid topic → `MID` list, Final topic → `FINAL` list, Lab card → `LABS` list
- Drive link `https://drive.google.com/file/d/ABC123/view` হলে ID = `ABC123`

## Update করার নিয়ম
```bash
git add .
git commit -m "Add heap problem solving class"
git push
```
১–২ মিনিট পরে cse220.talhaoabu.com এ update চলে আসবে।

## Local এ দেখা
`index.html` browser এ open করো (VS Code এ "Live Server" extension থাকলে আরও সহজ)।
