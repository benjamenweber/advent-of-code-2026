/**
--- Day 1: Dusty Shed ---

"So, you know how we've been having such bad weather?" The Elf's hat is almost blown off her head as she leads you further into the outskirts of the North Pole complex. "The planes haven't been able to fly for a while, which means we're getting quite low on supplies. If we don't get new parts soon, we won't have time to make all the presents for Christmas!"

She leads you around a corner and toward a building you've never been inside. "Of course, we haven't always used planes." You almost trip over a long piece of metal as she slowly pushes open a rusty door on the side of the building. It takes your vision a few moments to adjust to the darkness; at first, all you can make out is dust and cobwebs.

"That brings us to our backup plan." You finally manage to resolve the large machine in the middle of the room: it's a giant Christmas train! Elves are hurriedly cleaning, organizing, loading, and otherwise preparing the train for immediate departure.

The Elf carefully leads you through the chaos. "There's an old rail network that reaches enough of the important facilities near here to get us what we need, if you're quick." Clearly, the Elves have already decided that you will be going on this mission.

To save Christmas, the Elves need you to return with the supplies they need by December 12th.

Collect stars by solving puzzles. Two puzzles will be made available on each day; the second puzzle is unlocked when you complete the first. Each puzzle grants one star. Good luck!

There are only six more types of things that the Elves need to find and load on the train before it can depart. All of the crates, tanks, boxes, and bins are labeled with the ID number of the type of thing they contain; the Elves have even found a list of each container's ID number (your puzzle input) for you to reference.

Unfortunately, although there was clearly a careful inventory management system at work here once, those records seem to have been lost, and so nobody remembers what each ID actually means.

You approach a group of Elves searching for the contraptions, gizmos, and apparatuses. They have had no luck searching through the hundreds of crates, but one of the Elves seems to recall that they used to have a lot of apparatuses and gizmos and contraptions.

Maybe there's a faster way to find what they're looking for: identify the three most common IDs in the list. For example:

57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76

In this list, the three most common IDs are 76, 57, and 43. Surely, these are the IDs for the gizmos, contraptions, and apparatuses! (Multiplying these IDs together gives 186276.)

Analyze your list of IDs. What do you get if you multiply together the three IDs which appear most often?

Your puzzle answer was 60660620.
--- Part Two ---

That worked perfectly! The Elves quickly locate all the contraptions, apparatuses, and gizmos they need.

While they're loaded onto the train, you go to help the Elves looking for the remaining three types of things they need: thingamabobs, thingamajigs, and screws. One of the Elves vaguely recalls her grandfather complaining about how he had to walk all the way across the shed every time he needed a thingamajig, thingamabob, or a screw, since there were always so few containers of each.

This time, you'll need to identify the three least common IDs in the list. In the example list above, the three least common IDs are 45, 78, and 55; these multiply together to produce 193050.

Analyze your list of IDs again. What do you get if you multiply together the three IDs which appear least often?

Your puzzle answer was 506810304.
 */


/**
 * Solution:
 * - How to call
 * node day1.js
 * - TLDR
 *  Traverse the list of numbers, incrementing number:occurences in an Object.
 *  Then traverse the Objects keys, storing the three most common(part 2: least common) occurences in 3 variables, and returning the product.
 *  
 * 
 * - Assumptions 
 * Multiplying 3 most common IDs doesn't overflow number type
 * At least 3 distinct numbers, otherwise it returns the multiplication of the most common numbers or 1(rather than null/error/etc.)
 */
// node day1.js 
var fs = require("fs");
// var buffer = fs.readFileSync("day1input.txt");
var buffer = fs.readFileSync("day1input2.txt");
// debug
// console.log(buffer.toString());

function part1(buffer) {
    var ids = buffer.toString().split("\n").map(id => parseInt(id));
    var countDict = {};
    for(let id of ids) {
        countDict[id] = countDict[id] ? countDict[id] + 1 : 1;
    }
    var count1 = 0;
    var count2 = 0;
    var count3 = 0;
    var id1 = 1;
    var id2 = 1;
    var id3 = 1;
    for (let key of Object.keys(countDict)) {
        var count = countDict[key];
        if (count > count1) {
            count3 = count2;
            id3 = id2;
            count2 = count1;
            id2 = id1;
            count1 = count;
            id1 = parseInt(key);
        } else if (count > count2) {
            count3 = count2;
            id3 = id2;
            count2 = count;
            id2 = parseInt(key);
        } else if (count > count3) {
            count3 = count;
            id3 = parseInt(key);
        }
    }
    // Result
    return id1*id2*id3
}

function part2(buffer) {
    var ids = buffer.toString().split("\n").map(id => parseInt(id));
    var countDict = {};
    for(let id of ids) {
        countDict[id] = countDict[id] ? countDict[id] + 1 : 1;
    }
    var count1 = Number.MAX_SAFE_INTEGER;
    var count2 = Number.MAX_SAFE_INTEGER;
    var count3 = Number.MAX_SAFE_INTEGER;
    var id1 = 1;
    var id2 = 1;
    var id3 = 1;
    for (let key of Object.keys(countDict)) {
        var count = countDict[key];
        if (count < count1) {
            count3 = count2;
            id3 = id2;
            count2 = count1;
            id2 = id1;
            count1 = count;
            id1 = parseInt(key);
        } else if (count < count2) {
            count3 = count2;
            id3 = id2;
            count2 = count;
            id2 = parseInt(key);
        } else if (count < count3) {
            count3 = count;
            id3 = parseInt(key);
        }
    }
    // Result
    return id1*id2*id3
}

console.log(part2(buffer));