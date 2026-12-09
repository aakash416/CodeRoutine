import React from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Grid,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import SkipNextRoundedIcon from "@mui/icons-material/SkipNextRounded";
import SkipPreviousRoundedIcon from "@mui/icons-material/SkipPreviousRounded";
import { useTheme } from "@mui/material/styles";

const makeFrame = (title, detail, props = {}) => ({ title, detail, ...props });

const bubbleFrames = () => {
  const values = [5, 1, 4, 2, 8];
  const frames = [makeFrame("Start with the unsorted values", "Bubble sort compares neighboring values and swaps them when they are out of order.", { items: [...values], active: [] })];
  for (let end = values.length - 1; end > 0; end -= 1) {
    for (let index = 0; index < end; index += 1) {
      frames.push(makeFrame(
        `Compare ${values[index]} and ${values[index + 1]}`,
        values[index] > values[index + 1] ? "The left value is larger, so this pair must swap." : "This pair is already in order, so keep moving.",
        { items: [...values], active: [index, index + 1], sorted: Array.from({ length: values.length - end }, (_, i) => values.length - 1 - i) }
      ));
      if (values[index] > values[index + 1]) {
        [values[index], values[index + 1]] = [values[index + 1], values[index]];
        frames.push(makeFrame("Swap the neighboring values", "The larger value moves one step to the right. Repeating this places the largest remaining value at the end.", { items: [...values], active: [index, index + 1], sorted: Array.from({ length: values.length - end }, (_, i) => values.length - 1 - i) }));
      }
    }
  }
  frames.push(makeFrame("The array is sorted", "Every pass places one more largest value in its final position.", { items: [...values], sorted: values.map((_, i) => i), active: [] }));
  return frames;
};

const lessons = {
  "01": {
    title: "Programming foundations",
    type: "memory",
    frames: [
      makeFrame("A variable holds a value", "The variable score contains the number 8.", { items: [{ label: "score", value: "8", note: "value" }, { label: "memory", value: "slot A", note: "storage" }] }),
      makeFrame("Objects live behind references", "A variable can hold a reference to an object stored elsewhere.", { items: [{ label: "profile", value: "→ 0xA0", note: "reference" }, { label: "0xA0", value: "{ level: 8 }", note: "object" }] }),
      makeFrame("Copying a reference shares the object", "Both variables point to the same object, so changing it through one reference is visible through the other.", { items: [{ label: "first", value: "→ 0xA0", note: "reference" }, { label: "second", value: "→ 0xA0", note: "same reference" }, { label: "0xA0", value: "{ level: 9 }", note: "updated object" }] }),
    ],
  },
  "02": {
    title: "Complexity analysis",
    type: "complexity",
    frames: [
      makeFrame("Small input: n = 8", "Constant work stays flat, logarithmic work grows slowly, and quadratic work grows quickly.", { inputSize: 8, rows: [["O(1)", 1], ["O(log n)", 3], ["O(n)", 8], ["O(n²)", 64]] }),
      makeFrame("Larger input: n = 16", "Doubling n doubles linear work, but multiplies quadratic work by four.", { inputSize: 16, rows: [["O(1)", 1], ["O(log n)", 4], ["O(n)", 16], ["O(n²)", 256]] }),
      makeFrame("Scale changes the trade-off", "When input grows, the shape of the growth matters more than a small constant difference.", { inputSize: 32, rows: [["O(1)", 1], ["O(log n)", 5], ["O(n)", 32], ["O(n²)", 1024]] }),
    ],
  },
  "04": {
    title: "Strings and pattern matching",
    type: "characters",
    frames: [
      makeFrame("Align the pattern at index 0", "Compare each pattern character with the text at the current offset.", { items: [..."CABAC"], pattern: "BAC", offset: 0, active: [0] }),
      makeFrame("The first character does not match", "C is not B, so shift the pattern one position to the right.", { items: [..."CABAC"], pattern: "BAC", offset: 1, active: [1] }),
      makeFrame("The full pattern matches", "B, A, and C match the text from index 1 through index 3.", { items: [..."CABAC"], pattern: "BAC", offset: 1, active: [1, 2, 3], done: [1, 2, 3] }),
    ],
  },
  "05": {
    title: "Searching algorithms",
    type: "cells",
    frames: [
      makeFrame("Start with the full sorted range", "Binary search checks the middle value of the current range.", { items: [3, 7, 11, 18, 24, 31, 42], active: [3], labels: { 0: "low", 3: "mid", 6: "high" } }),
      makeFrame("Discard the lower half", "18 is smaller than the target 24, so every value at index 3 or below can be discarded.", { items: [3, 7, 11, 18, 24, 31, 42], active: [5], labels: { 4: "low", 5: "mid", 6: "high" }, done: [0, 1, 2, 3] }),
      makeFrame("Keep the lower half of the remaining range", "31 is larger than 24, so discard 31 and 42.", { items: [3, 7, 11, 18, 24, 31, 42], active: [4], labels: { 4: "low · mid · high" }, done: [0, 1, 2, 3, 5, 6] }),
      makeFrame("Target found", "The search finishes after three comparisons. Binary search takes O(log n) time on sorted data.", { items: [3, 7, 11, 18, 24, 31, 42], active: [4], labels: { 4: "found" }, done: [0, 1, 2, 3, 5, 6] }),
    ],
  },
  "06": { title: "Sorting algorithms", type: "bars", frames: bubbleFrames() },
  "07": {
    title: "Recursion and backtracking",
    type: "stack",
    frames: [
      makeFrame("Call factorial(4)", "The function cannot return yet, so it asks for factorial(3).", { items: ["factorial(4)"], active: [0] }),
      makeFrame("Calls build up", "Each call waits for the smaller subproblem to finish.", { items: ["factorial(4)", "factorial(3)", "factorial(2)"], active: [2] }),
      makeFrame("Reach the base case", "factorial(1) returns 1. The call stack can now unwind.", { items: ["factorial(4)", "factorial(3)", "factorial(2)", "factorial(1)"], active: [3] }),
      makeFrame("Return through the stack", "factorial(2) returns 2, factorial(3) returns 6, and factorial(4) returns 24.", { items: ["factorial(4) = 24", "factorial(3) = 6", "factorial(2) = 2"], active: [0, 1, 2] }),
    ],
  },
  "08": {
    title: "Linked lists",
    type: "linked",
    frames: [
      makeFrame("Follow the next pointers", "Each node stores a value and a reference to the next node.", { items: ["A", "B", "C", "D"], direction: "→", active: [0] }),
      makeFrame("Keep a reference to the next node", "Before reversing a link, save where the current node points.", { items: ["A", "B", "C", "D"], direction: "→", active: [0, 1], note: "next = B" }),
      makeFrame("Reverse the first pointer", "A now points back to null; B becomes the current node.", { items: ["A", "B", "C", "D"], direction: "←", active: [0, 1], done: [0] }),
      makeFrame("Continue until the list is reversed", "Repeat the save-and-reverse operation for each node.", { items: ["D", "C", "B", "A"], direction: "←", active: [0], done: [1, 2, 3] }),
    ],
  },
  "09": {
    title: "Stacks and queues",
    type: "structures",
    frames: [
      makeFrame("A stack starts empty", "A stack uses last-in, first-out ordering.", { structure: "stack", items: [] }),
      makeFrame("Push 4, then push 9", "New values are added at the top of the stack.", { structure: "stack", items: ["4 · bottom", "9 · top"], active: [1] }),
      makeFrame("Pop removes the top value", "9 was added last, so it is the first value removed.", { structure: "stack", items: ["4 · top"], active: [0], note: "removed 9" }),
      makeFrame("A queue serves in arrival order", "Enqueue A, then B. Dequeue removes A from the front.", { structure: "queue", items: ["B · next"], note: "A was served first" }),
    ],
  },
  "10": {
    title: "Hashing",
    type: "buckets",
    frames: [
      makeFrame("Choose a hash function", "For this example, bucket = key mod 5.", { buckets: [[], [], [], [], []], activeBucket: -1 }),
      makeFrame("Insert key 12", "12 mod 5 is 2, so key 12 goes into bucket 2.", { buckets: [[], [], ["12"], [], []], activeBucket: 2 }),
      makeFrame("A collision occurs", "22 also maps to bucket 2. Chaining keeps both keys in that bucket.", { buckets: [[], [], ["12", "22"], [], []], activeBucket: 2 }),
      makeFrame("Insert another key", "7 mod 5 is 2 as well; the bucket chain now contains three keys.", { buckets: [[], [], ["12", "22", "7"], [], []], activeBucket: 2 }),
    ],
  },
  "11": {
    title: "Trees and binary search trees",
    type: "tree",
    frames: [
      makeFrame("Start at the root", "In a binary search tree, smaller values are on the left and larger values are on the right.", { items: [8, 4, 12, 2, 6, 10, 14], active: [0] }),
      makeFrame("Go left before visiting 4", "Inorder traversal keeps moving left until there are no more left children.", { items: [8, 4, 12, 2, 6, 10, 14], active: [1, 3] }),
      makeFrame("Visit nodes in sorted order", "The inorder sequence for a binary search tree is sorted.", { items: [8, 4, 12, 2, 6, 10, 14], active: [1], done: [3] }),
      makeFrame("Complete the traversal", "The visited order is 2, 4, 6, 8, 10, 12, 14.", { items: [8, 4, 12, 2, 6, 10, 14], active: [], done: [0, 1, 2, 3, 4, 5, 6] }),
    ],
  },
  "12": {
    title: "Heaps and priority queues",
    type: "heap",
    frames: [
      makeFrame("Start with a min-heap", "Every parent is less than or equal to its children.", { items: [4, 8, 6, 12] }),
      makeFrame("Insert 3 at the next open spot", "Complete-tree shape is preserved by adding at the end.", { items: [4, 8, 6, 12, 3], active: [4] }),
      makeFrame("Restore heap order", "3 is smaller than its parent 8, so swap them.", { items: [4, 3, 6, 12, 8], active: [1, 4] }),
      makeFrame("Bubble the new value up", "3 is also smaller than 4, so it becomes the root.", { items: [3, 4, 6, 12, 8], active: [0, 1] }),
    ],
  },
  "13": {
    title: "Graphs and traversal",
    type: "graph",
    frames: [
      makeFrame("Begin breadth-first search at A", "BFS visits neighbors in layers and uses a queue.", { current: "A", visited: ["A"], queue: ["B", "C"] }),
      makeFrame("Visit B next", "A's neighbors were enqueued in order: B, then C.", { current: "B", visited: ["A", "B"], queue: ["C", "D"] }),
      makeFrame("Visit C", "BFS continues through the queue before going deeper.", { current: "C", visited: ["A", "B", "C"], queue: ["D", "E"] }),
      makeFrame("Continue outward", "The search reaches D and E, then finds F through D.", { current: "D", visited: ["A", "B", "C", "D"], queue: ["E", "F"] }),
      makeFrame("Traversal complete", "All connected vertices have been visited.", { current: "F", visited: ["A", "B", "C", "D", "E", "F"], queue: [] }),
    ],
  },
  "14": {
    title: "Greedy algorithms",
    type: "intervals",
    frames: [
      makeFrame("Sort activities by finish time", "Choosing the activity that ends earliest leaves the most room for later choices.", { items: [{ label: "A", start: 1, end: 3 }, { label: "B", start: 2, end: 5 }, { label: "C", start: 4, end: 6 }, { label: "D", start: 6, end: 7 }], active: [], selected: [] }),
      makeFrame("Choose activity A", "A finishes at 3, so take it first.", { items: [{ label: "A", start: 1, end: 3 }, { label: "B", start: 2, end: 5 }, { label: "C", start: 4, end: 6 }, { label: "D", start: 6, end: 7 }], active: [0], selected: [0] }),
      makeFrame("Skip B and choose C", "B overlaps A. C starts after A finishes, so C is compatible.", { items: [{ label: "A", start: 1, end: 3 }, { label: "B", start: 2, end: 5 }, { label: "C", start: 4, end: 6 }, { label: "D", start: 6, end: 7 }], active: [1, 2], selected: [0, 2] }),
      makeFrame("Choose D", "D starts when C ends, so the final compatible set is A, C, D.", { items: [{ label: "A", start: 1, end: 3 }, { label: "B", start: 2, end: 5 }, { label: "C", start: 4, end: 6 }, { label: "D", start: 6, end: 7 }], active: [3], selected: [0, 2, 3] }),
    ],
  },
  "15": {
    title: "Dynamic programming",
    type: "table",
    frames: [
      makeFrame("Set the base cases", "F(0) = 0 and F(1) = 1 are known without further work.", { items: [0, 1, "?", "?", "?", "?", "?"] }),
      makeFrame("Fill F(2)", "F(2) = F(1) + F(0) = 1.", { items: [0, 1, 1, "?", "?", "?", "?"], active: [2] }),
      makeFrame("Reuse saved answers", "F(3) = F(2) + F(1) = 2; no recursive work needs to be repeated.", { items: [0, 1, 1, 2, "?", "?", "?"], active: [3], done: [0, 1, 2] }),
      makeFrame("Finish the table", "The stored values give F(6) = 8 in a single pass.", { items: [0, 1, 1, 2, 3, 5, 8], active: [6], done: [0, 1, 2, 3, 4, 5] }),
    ],
  },
  "16": {
    title: "Advanced data structures · Union-Find",
    type: "groups",
    frames: [
      makeFrame("Start with separate sets", "Each node is its own representative.", { groups: [["A"], ["B"], ["C"], ["D"], ["E"]], active: [0] }),
      makeFrame("Union A and B", "The union operation connects two disjoint sets.", { groups: [["A", "B"], ["C"], ["D"], ["E"]], active: [0] }),
      makeFrame("Union C and D", "Another pair is combined; the other sets remain unchanged.", { groups: [["A", "B"], ["C", "D"], ["E"]], active: [1] }),
      makeFrame("Join the larger groups", "Union(A, D) combines both groups through their representatives.", { groups: [["A", "B", "C", "D"], ["E"]], active: [0] }),
      makeFrame("Find the representative", "Find(B) follows parent links to the root. Path compression can make later finds faster.", { groups: [["A", "B", "C", "D"], ["E"]], active: [0], note: "root(B) = A" }),
    ],
  },
  "17": {
    title: "Advanced algorithms · Dijkstra",
    type: "table",
    frames: [
      makeFrame("Initialize distances", "Start at A with distance 0. Every other vertex is initially unreachable.", { items: ["A · 0", "B · ∞", "C · ∞", "D · ∞", "E · ∞", "F · ∞"], active: [0] }),
      makeFrame("Relax edges from A", "A connects to B with cost 4 and C with cost 2.", { items: ["A · 0", "B · 4", "C · 2", "D · ∞", "E · ∞", "F · ∞"], active: [1, 2], done: [0] }),
      makeFrame("Settle C next", "C is the closest unsettled vertex. Its edges give D a distance of 10 and E a distance of 12.", { items: ["A · 0", "B · 4", "C · 2", "D · 10", "E · 12", "F · ∞"], active: [3, 4], done: [0, 2] }),
      makeFrame("Find a shorter route through B", "B reaches D with cost 9, improving the previous distance of 10.", { items: ["A · 0", "B · 4", "C · 2", "D · 9", "E · 12", "F · ∞"], active: [3], done: [0, 1, 2] }),
      makeFrame("Update distances through D", "D improves E to 11 and reaches F with cost 15.", { items: ["A · 0", "B · 4", "C · 2", "D · 9", "E · 11", "F · 15"], active: [4, 5], done: [0, 1, 2, 3] }),
      makeFrame("Finish with the shortest distances", "The route to F improves to 14 through E. Dijkstra requires non-negative edge weights.", { items: ["A · 0", "B · 4", "C · 2", "D · 9", "E · 11", "F · 14"], active: [5], done: [0, 1, 2, 3, 4] }),
    ],
  },
  "18": {
    title: "Interview preparation",
    type: "flow",
    frames: [
      makeFrame("Understand the prompt", "Restate the problem, clarify inputs, and ask about constraints.", { items: ["Understand", "Plan", "Code", "Test"], active: [0] }),
      makeFrame("Plan before coding", "Choose a data structure and explain the expected time and space costs.", { items: ["Understand", "Plan", "Code", "Test"], active: [1], done: [0] }),
      makeFrame("Implement in small steps", "Talk through important decisions and keep the solution readable.", { items: ["Understand", "Plan", "Code", "Test"], active: [2], done: [0, 1] }),
      makeFrame("Test edge cases", "Walk through a normal example and at least one boundary case.", { items: ["Understand", "Plan", "Code", "Test"], active: [3], done: [0, 1, 2] }),
    ],
    quiz: {
      question: "A sorted array has 100,000 values. You need to find one target. Which approach should you explain first?",
      answers: ["Scan every item from the beginning", "Use binary search and halve the range each step", "Sort the array again, then scan it"],
      correct: 1,
      explanation: "The array is already sorted, so binary search can find the target in O(log n) time.",
    },
  }
};

const moduleOptions = [
  ["01", "Foundations"], ["02", "Complexity"], ["03", "Arrays"], ["04", "Strings"],
  ["05", "Searching"], ["06", "Sorting"], ["07", "Recursion"], ["08", "Linked lists"],
  ["09", "Stacks & queues"], ["10", "Hashing"], ["11", "Trees"], ["12", "Heaps"],
  ["13", "Graphs"], ["14", "Greedy"], ["15", "Dynamic programming"], ["16", "Union-Find"],
  ["17", "Dijkstra"], ["18", "Interview prep"],
];

const treeCoordinates = [
  [250, 34], [135, 112], [365, 112], [72, 206], [198, 206], [302, 206], [428, 206],
];
const graphNodes = [
  { id: "A", x: 90, y: 105 }, { id: "B", x: 205, y: 55 }, { id: "C", x: 205, y: 165 },
  { id: "D", x: 345, y: 55 }, { id: "E", x: 345, y: 165 }, { id: "F", x: 455, y: 105 },
];
const graphEdges = [["A", "B"], ["A", "C"], ["B", "D"], ["C", "E"], ["D", "F"]];

const ItemCell = ({ value, index, active, done, label, color }) => (
  <Paper
    elevation={0}
    sx={{
      minWidth: 56,
      px: 1.25,
      py: 1,
      textAlign: "center",
      border: "1px solid",
      borderColor: active ? "primary.main" : done ? "success.main" : "divider",
      borderRadius: 2.25,
      bgcolor: active ? "action.selected" : done ? "action.hover" : "background.paper",
      color: color || "text.primary",
      transform: active ? "translateY(-3px)" : "none",
      transition: "transform .25s ease, border-color .25s ease, background-color .25s ease",
      "@media (prefers-reduced-motion: reduce)": { transition: "none", transform: "none" },
    }}
  >
    {label && <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>{label}</Typography>}
    <Typography sx={{ fontWeight: 850, lineHeight: 1.25 }}>{value}</Typography>
    {index !== undefined && <Typography variant="caption" color="text.secondary">{index}</Typography>}
  </Paper>
);

function Visual({ lesson, frame }) {
  const theme = useTheme();
  if (lesson.type === "memory") {
    return <Grid container spacing={1.25}>{frame.items.map((item, index) => <Grid item xs={12} sm={6} key={item.label}><Paper variant="outlined" sx={{ p: 1.75, borderRadius: 2.5, bgcolor: "background.paper" }}><Typography variant="caption" color="text.secondary">{item.note}</Typography><Typography sx={{ fontWeight: 850 }}>{item.label}</Typography><Typography sx={{ mt: 0.5, color: "primary.main", fontFamily: "monospace", overflowWrap: "anywhere" }}>{item.value}</Typography></Paper></Grid>)}</Grid>;
  }
  if (lesson.type === "complexity") {
    const max = Math.max(...frame.rows.map(([, value]) => value));
    return <Stack spacing={1.25}>{frame.rows.map(([label, value]) => <Stack key={label} direction="row" alignItems="center" spacing={1.25}><Typography sx={{ width: 70, fontFamily: "monospace", fontWeight: 800 }}>{label}</Typography><Box sx={{ flex: 1, height: 18, borderRadius: 5, overflow: "hidden", bgcolor: "action.hover" }}><Box sx={{ width: `${Math.max(3, (value / max) * 100)}%`, minWidth: 8, height: "100%", borderRadius: 5, bgcolor: label === "O(n²)" ? "warning.main" : label === "O(n)" ? "primary.main" : "success.main", transition: "width .5s ease" }} /></Box><Typography variant="caption" color="text.secondary" sx={{ minWidth: 40, textAlign: "right" }}>{value}</Typography></Stack>)}</Stack>;
  }
  if (lesson.type === "characters") {
    return <Stack spacing={1.5}><Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>{frame.items.map((char, index) => <ItemCell key={index} value={char} index={index} active={frame.active?.includes(index)} done={frame.done?.includes(index)} />)}</Stack><Stack direction="row" alignItems="center" spacing={1}><Typography variant="caption" color="text.secondary" sx={{ minWidth: 54 }}>Pattern</Typography><Stack direction="row" spacing={0.75}>{[...frame.pattern].map((char, index) => <ItemCell key={index} value={char} active={index + frame.offset === frame.active?.[0]} done={frame.done?.includes(index + frame.offset)} />)}</Stack></Stack></Stack>;
  }
  if (lesson.type === "bars") {
    const max = Math.max(...frame.items);
    return <Stack direction="row" alignItems="flex-end" justifyContent="center" spacing={{ xs: 1, sm: 2 }} sx={{ minHeight: 220, pt: 2 }}>{frame.items.map((value, index) => <Stack key={index} alignItems="center" spacing={0.75} sx={{ flex: 1, maxWidth: 76 }}><Box sx={{ width: "100%", height: `${Math.max(28, (value / max) * 165)}px`, borderRadius: "10px 10px 3px 3px", bgcolor: frame.active?.includes(index) ? "warning.main" : frame.sorted?.includes(index) ? "success.main" : "primary.main", opacity: frame.active?.includes(index) ? 1 : 0.86, transition: "height .32s ease, background-color .32s ease" }} /><Typography sx={{ fontWeight: 850 }}>{value}</Typography></Stack>)}</Stack>;
  }
  if (lesson.type === "cells" || lesson.type === "table") {
    return <Stack direction="row" spacing={0.9} useFlexGap flexWrap="wrap">{frame.items.map((value, index) => <ItemCell key={index} value={value} index={lesson.type === "table" ? index : undefined} active={frame.active?.includes(index)} done={frame.done?.includes(index)} label={frame.labels?.[index]} />)}</Stack>;
  }
  if (lesson.type === "stack" || lesson.type === "structures") {
    const queue = frame.structure === "queue";
    return <Stack direction={queue ? "row" : "column-reverse"} spacing={0.75} sx={{ minHeight: 156, alignItems: queue ? "center" : "flex-start", justifyContent: "flex-start" }}>{frame.items.length ? frame.items.map((value, index) => <Paper key={index} elevation={0} sx={{ p: 1.15, minWidth: queue ? 100 : 180, border: 1, borderColor: index === frame.items.length - 1 ? "primary.main" : "divider", borderRadius: 2, bgcolor: index === frame.items.length - 1 ? "action.selected" : "background.paper", transition: "all .25s ease" }}><Typography variant="body2" sx={{ fontWeight: 800 }}>{value}</Typography></Paper>) : <Typography color="text.secondary">Empty — add an item to begin.</Typography>}</Stack>;
  }
  if (lesson.type === "linked") {
    return <Stack direction="row" alignItems="center" spacing={0.75} useFlexGap flexWrap="wrap" sx={{ minHeight: 130 }}>{frame.items.map((value, index) => <React.Fragment key={value}><Paper elevation={0} sx={{ display: "grid", placeItems: "center", minWidth: 60, minHeight: 58, px: 1, border: 1, borderColor: frame.active?.includes(index) ? "primary.main" : frame.done?.includes(index) ? "success.main" : "divider", borderRadius: 2.5, bgcolor: frame.active?.includes(index) ? "action.selected" : "background.paper", transition: "all .25s ease" }}><Typography sx={{ fontWeight: 850 }}>{value}</Typography><Typography variant="caption" color="text.secondary">node</Typography></Paper>{index < frame.items.length - 1 && <Typography color="primary.main" sx={{ fontWeight: 900, fontSize: "1.35rem" }}>{frame.direction || "→"}</Typography>}</React.Fragment>)}</Stack>;
  }
  if (lesson.type === "buckets") {
    return <Grid container spacing={1}>{frame.buckets.map((bucket, index) => <Grid item xs={6} sm={2.4} key={index}><Paper elevation={0} sx={{ minHeight: 94, p: 1.25, border: 1, borderColor: frame.activeBucket === index ? "primary.main" : "divider", borderRadius: 2.5, bgcolor: frame.activeBucket === index ? "action.selected" : "background.paper", transition: "all .25s ease" }}><Typography variant="caption" color="text.secondary">bucket {index}</Typography><Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap sx={{ mt: 0.8 }}>{bucket.length ? bucket.map((value) => <Chip key={value} size="small" label={value} color={frame.activeBucket === index ? "primary" : "default"} />) : <Typography variant="body2" color="text.disabled">empty</Typography>}</Stack></Paper></Grid>)}</Grid>;
  }
  if (lesson.type === "tree" || lesson.type === "heap") {
    const nodes = frame.items.map((value, index) => ({ value, index, position: treeCoordinates[index] })).filter((node) => node.value !== null && node.value !== undefined);
    return <Box component="svg" viewBox="0 0 500 245" role="img" aria-label={lesson.type === "heap" ? "Heap tree diagram" : "Binary search tree diagram"} sx={{ display: "block", width: "100%", maxHeight: 280, overflow: "visible" }}>
      {nodes.filter((node) => node.index > 0).map((node) => { const parent = nodes.find((item) => item.index === Math.floor((node.index - 1) / 2)); return parent ? <line key={`edge-${node.index}`} x1={parent.position[0]} y1={parent.position[1]} x2={node.position[0]} y2={node.position[1]} stroke="currentColor" strokeOpacity=".28" strokeWidth="3" /> : null; })}
      {nodes.map((node) => { const active = frame.active?.includes(node.index); const done = frame.done?.includes(node.index); return <g key={node.index}><circle cx={node.position[0]} cy={node.position[1]} r="25" fill={active ? theme.palette.primary.main : done ? theme.palette.success.main : theme.palette.background.paper} stroke={active || done ? "none" : theme.palette.divider} strokeWidth="2" /><text x={node.position[0]} y={node.position[1] + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={active || done ? "#fff" : theme.palette.text.primary}>{node.value}</text></g>; })}
    </Box>;
  }
  if (lesson.type === "graph") {
    const isVisited = (id) => frame.visited?.includes(id);
    return <Box sx={{ position: "relative", width: "100%", maxWidth: 560, mx: "auto" }}><Box component="svg" viewBox="0 0 510 220" role="img" aria-label="Graph breadth first traversal diagram" sx={{ display: "block", width: "100%", overflow: "visible" }}>
      {graphEdges.map(([from, to]) => { const a = graphNodes.find((node) => node.id === from); const b = graphNodes.find((node) => node.id === to); return <line key={from + to} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={theme.palette.divider} strokeWidth="3" />; })}
      {graphNodes.map((node) => { const active = frame.current === node.id; const visited = isVisited(node.id); return <g key={node.id}><circle cx={node.x} cy={node.y} r="24" fill={active ? theme.palette.primary.main : visited ? theme.palette.success.main : theme.palette.background.paper} stroke={active || visited ? "none" : theme.palette.divider} strokeWidth="2" /><text x={node.x} y={node.y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={active || visited ? "#fff" : theme.palette.text.primary}>{node.id}</text></g>; })}
    </Box><Stack direction="row" justifyContent="center" spacing={1} sx={{ mt: 1 }}><Chip size="small" label={`Queue: ${frame.queue.length ? frame.queue.join(" → ") : "empty"}`} variant="outlined" /><Chip size="small" label={`Visited: ${frame.visited.join(", ")}`} color="success" variant="outlined" /></Stack></Box>;
  }
  if (lesson.type === "groups") {
    return <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ minHeight: 140, alignContent: "center" }}>
      {frame.groups.map((group, index) => <Paper key={group.join("")} elevation={0} sx={{ minWidth: 125, p: 1.5, border: 1, borderColor: frame.active?.includes(index) ? "primary.main" : "divider", borderRadius: 2.5, bgcolor: frame.active?.includes(index) ? "action.selected" : "background.paper", transition: "all .25s ease" }}>
        <Typography variant="caption" color="text.secondary">set {index + 1} · root {group[0]}</Typography>
        <Stack direction="row" spacing={0.6} flexWrap="wrap" useFlexGap sx={{ mt: 0.8 }}>{group.map((node) => <Chip key={node} label={node} size="small" color={frame.active?.includes(index) ? "primary" : "default"} />)}</Stack>
      </Paper>)}
    </Stack>;
  }
  if (lesson.type === "intervals") {
    return <Stack spacing={1.25}>{frame.items.map((activity, index) => <Stack key={activity.label} direction="row" alignItems="center" spacing={1.25}><Chip size="small" label={activity.label} color={frame.selected?.includes(index) ? "success" : frame.active?.includes(index) ? "primary" : "default"} /><Box sx={{ flex: 1, height: 24, position: "relative", bgcolor: "action.hover", borderRadius: 1.5, overflow: "hidden" }}><Box sx={{ position: "absolute", left: `${(activity.start / 8) * 100}%`, width: `${((activity.end - activity.start) / 8) * 100}%`, top: 3, bottom: 3, borderRadius: 1, bgcolor: frame.selected?.includes(index) ? "success.main" : frame.active?.includes(index) ? "primary.main" : "text.disabled", transition: "all .3s ease" }} /></Box><Typography variant="caption" color="text.secondary" sx={{ minWidth: 45 }}>{activity.start}–{activity.end}</Typography></Stack>)}</Stack>;
  }
  if (lesson.type === "flow") {
    return <Stack direction={{ xs: "column", sm: "row" }} alignItems="center" spacing={1} useFlexGap flexWrap="wrap">{frame.items.map((item, index) => <React.Fragment key={item}><Paper elevation={0} sx={{ width: { xs: "100%", sm: "auto" }, flex: 1, p: 1.4, textAlign: "center", border: 1, borderColor: frame.active?.includes(index) ? "primary.main" : frame.done?.includes(index) ? "success.main" : "divider", borderRadius: 2.5, bgcolor: frame.active?.includes(index) ? "action.selected" : "background.paper", transition: "all .25s ease" }}><Typography variant="caption" color="text.secondary">STEP 0{index + 1}</Typography><Typography sx={{ fontWeight: 850 }}>{item}</Typography></Paper>{index < frame.items.length - 1 && <ArrowForwardRoundedIcon color="action" sx={{ display: { xs: "none", sm: "block" } }} />}</React.Fragment>)}</Stack>;
  }
  return null;
}

const DSATopicLab = ({ selectedStage, onSelectStage }) => {
  const lesson = lessons[selectedStage];
  const [step, setStep] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [fastMode, setFastMode] = React.useState(false);
  const [quizAnswer, setQuizAnswer] = React.useState(null);
  const [quizChecked, setQuizChecked] = React.useState(false);

  React.useEffect(() => {
    setStep(0);
    setIsPlaying(false);
    setQuizAnswer(null);
    setQuizChecked(false);
  }, [selectedStage]);

  React.useEffect(() => {
    if (!isPlaying || !lesson) return undefined;
    const timer = window.setInterval(() => {
      setStep((current) => Math.min(current + 1, lesson.frames.length - 1));
    }, fastMode ? 550 : 1050);
    return () => window.clearInterval(timer);
  }, [isPlaying, lesson, fastMode]);

  React.useEffect(() => {
    if (lesson && step >= lesson.frames.length - 1 && isPlaying) setIsPlaying(false);
  }, [step, isPlaying, lesson]);

  const currentFrame = lesson?.frames[step];
  const nextStep = () => {
    if (!lesson) return;
    setIsPlaying(false);
    setStep((current) => Math.min(current + 1, lesson.frames.length - 1));
  };
  const previousStep = () => {
    setIsPlaying(false);
    setStep((current) => Math.max(current - 1, 0));
  };
  const reset = () => {
    setIsPlaying(false);
    setStep(0);
    setQuizAnswer(null);
    setQuizChecked(false);
  };

  return (
    <Box id="topic-lab" component="section" aria-labelledby="topic-lab-title" sx={{ pt: { xs: 5, md: 7 }, scrollMarginTop: 24 }}>
      <Stack direction={{ xs: "column", md: "row" }} alignItems={{ xs: "flex-start", md: "flex-end" }} justifyContent="space-between" spacing={1.5} sx={{ mb: 2.5 }}>
        <Box>
          <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 850, letterSpacing: ".14em" }}>STEP THROUGH THE CONCEPT</Typography>
          <Typography id="topic-lab-title" component="h2" sx={{ mt: 0.35, fontSize: "clamp(1.7rem, 4vw, 2.4rem)", lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.04em" }}>
            Animated topic lessons
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.7, maxWidth: 720, lineHeight: 1.7 }}>
            Choose a stage, then play the explanation or step through it yourself.
          </Typography>
        </Box>
        <Chip icon={<PlayArrowRoundedIcon />} label="Play · pause · step" color="primary" variant="outlined" />
      </Stack>

      <Stack direction="row" spacing={0.8} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}>
        {moduleOptions.map(([stage, label]) => (
          <Chip key={stage} clickable label={label} color={selectedStage === stage ? "primary" : "default"} variant={selectedStage === stage ? "filled" : "outlined"} onClick={() => onSelectStage(stage)} />
        ))}
      </Stack>

      {selectedStage === "03" ? (
        <Paper elevation={0} sx={{ p: { xs: 2.25, sm: 3 }, border: 1, borderColor: "primary.main", borderRadius: 3.5, bgcolor: "background.paper" }}>
          <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" spacing={1.5}>
            <Box><Typography sx={{ fontWeight: 850 }}>Arrays have their own interactive lab above</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 0.4 }}>Add, update, remove, search, randomize, and traverse values in a memory map.</Typography></Box>
            <Button href="#array-lab" endIcon={<ArrowForwardRoundedIcon />} sx={{ flexShrink: 0, fontWeight: 800 }}>Go to array lab</Button>
          </Stack>
        </Paper>
      ) : lesson && currentFrame ? (
        <Paper elevation={0} sx={{ p: { xs: 2, sm: 3 }, border: 1, borderColor: "divider", borderRadius: 3.5, bgcolor: "background.paper" }}>
          <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" spacing={1.25} sx={{ mb: 2.25 }}>
            <Box>
              <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 850, letterSpacing: ".1em" }}>STAGE {selectedStage} · {lesson.title}</Typography>
              <Typography component="h3" sx={{ mt: 0.25, fontWeight: 850, fontSize: "1.25rem" }}>{currentFrame.title}</Typography>
            </Box>
            <Chip size="small" label={`Step ${step + 1} of ${lesson.frames.length}`} variant="outlined" />
          </Stack>

          <Paper variant="outlined" sx={{ display: "grid", placeItems: "center", minHeight: { xs: 190, sm: 230 }, p: { xs: 1.5, sm: 2.5 }, borderRadius: 3, bgcolor: "action.hover", overflow: "hidden" }}>
            <Box sx={{ width: "100%", maxWidth: 680 }}><Visual lesson={lesson} frame={currentFrame} /></Box>
          </Paper>

          <Typography sx={{ mt: 1.75, minHeight: { sm: 48 }, lineHeight: 1.65 }}>{currentFrame.detail}</Typography>
          <LinearProgress variant="determinate" value={((step + 1) / lesson.frames.length) * 100} sx={{ mt: 1.75, height: 6, borderRadius: 5 }} />

          <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "stretch", sm: "center" }} justifyContent="space-between" spacing={1.25} sx={{ mt: 1.75 }}>
            <Stack direction="row" spacing={1}>
              <Button onClick={previousStep} disabled={step === 0} startIcon={<SkipPreviousRoundedIcon />} variant="outlined">Previous</Button>
              <Button onClick={() => { setIsPlaying(false); setStep(0); }} startIcon={<RefreshRoundedIcon />} variant="text">Reset</Button>
            </Stack>
            <Stack direction="row" spacing={1}>
              <Button onClick={() => setFastMode((current) => !current)} variant="text" aria-label="Change animation speed">{fastMode ? "1.8× speed" : "1× speed"}</Button>
              <Button onClick={() => { if (step === lesson.frames.length - 1) setStep(0); setIsPlaying((current) => !current); }} variant="contained" startIcon={isPlaying ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />} sx={{ minWidth: 124 }}>
                {isPlaying ? "Pause" : step === lesson.frames.length - 1 ? "Replay" : "Play"}
              </Button>
              <Button onClick={nextStep} disabled={step === lesson.frames.length - 1} variant="outlined" aria-label="Next animation step"><SkipNextRoundedIcon /></Button>
            </Stack>
          </Stack>

          {lesson.quiz && (
            <Paper variant="outlined" sx={{ mt: 2.5, p: { xs: 2, sm: 2.5 }, borderRadius: 3 }}>
              <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 850, letterSpacing: ".1em" }}>QUICK CHECK</Typography>
              <Typography sx={{ mt: 0.4, fontWeight: 800 }}>{lesson.quiz.question}</Typography>
              <Stack spacing={0.75} sx={{ mt: 1.5 }}>
                {lesson.quiz.answers.map((answer, index) => (
                  <Button key={answer} onClick={() => { setQuizAnswer(index); setQuizChecked(false); }} variant={quizAnswer === index ? "contained" : "outlined"} color="inherit" sx={{ justifyContent: "flex-start", textAlign: "left", whiteSpace: "normal", py: 1, borderColor: quizAnswer === index ? "primary.main" : "divider" }}>
                    {answer}
                  </Button>
                ))}
              </Stack>
              <Button onClick={() => setQuizChecked(true)} disabled={quizAnswer === null} startIcon={<CheckCircleRoundedIcon />} sx={{ mt: 1.25 }}>Check answer</Button>
              {quizChecked && <Alert severity={quizAnswer === lesson.quiz.correct ? "success" : "warning"} sx={{ mt: 1 }}>{quizAnswer === lesson.quiz.correct ? lesson.quiz.explanation : "Try again. Look for the property in the prompt that makes one approach more efficient."}</Alert>}
            </Paper>
          )}
        </Paper>
      ) : (
        <Alert severity="info">Choose a topic from the roadmap to open its lesson.</Alert>
      )}
    </Box>
  );
};

export default DSATopicLab;
