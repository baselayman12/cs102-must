/* ==========================================================================
   CS 102 - MUST IT Educational Portal
   GPA calculator math - pure functions, no DOM.

   Model (deliberately structure-agnostic, works for any course and faculty):
     credits   - credit hours of the course
     total     - total marks the course is out of
     secured   - marks the student already has
     remaining - marks still to be earned

   Grade scale confirmed by the site owner as the one MUST uses.
   ========================================================================== */
(function (root, factory) {
    var api = factory();
    if (typeof module === 'object' && module.exports) { module.exports = api; }
    root.CS102GPA = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    var EPS = 1e-9;      // comparison slack for percentages
    var NUM_EPS = 1e-6;  // comparison slack for marks

    var SCALE = [
        { letter: 'A+', min: 95, max: 100, points: 4.0 },
        { letter: 'A',  min: 90, max: 95,  points: 4.0 },
        { letter: 'A-', min: 85, max: 90,  points: 3.6 },
        { letter: 'B+', min: 80, max: 85,  points: 3.3 },
        { letter: 'B',  min: 75, max: 80,  points: 3.0 },
        { letter: 'B-', min: 72, max: 75,  points: 2.7 },
        { letter: 'C+', min: 70, max: 72,  points: 2.3 },
        { letter: 'C',  min: 65, max: 70,  points: 2.0 },
        { letter: 'C-', min: 63, max: 65,  points: 1.7 },
        { letter: 'D+', min: 62, max: 63,  points: 1.3 },
        { letter: 'D',  min: 60, max: 62,  points: 1.0 },
        { letter: 'F',  min: 0,  max: 60,  points: 0 }
    ];

    /* The grade bands a student actually aims at. */
    var TARGETS = ['C+', 'B', 'B+', 'A-', 'A'];

    function num(value) {
        var n = parseFloat(value);
        return isFinite(n) ? n : 0;
    }

    function clampPercent(p) {
        if (!isFinite(p)) { return 0; }
        if (p < 0) { return 0; }
        if (p > 100) { return 100; }
        return p;
    }

    function scaleEntry(letter) {
        for (var i = 0; i < SCALE.length; i++) {
            if (SCALE[i].letter === letter) { return SCALE[i]; }
        }
        return null;
    }

    /* Lowest percentage that earns this letter. */
    function minPercentFor(letter) {
        var entry = scaleEntry(letter);
        return entry ? entry.min : 0;
    }

    function gradeFor(percent) {
        var p = clampPercent(percent);
        for (var i = 0; i < SCALE.length; i++) {
            if (p + EPS >= SCALE[i].min) {
                return { letter: SCALE[i].letter, points: SCALE[i].points };
            }
        }
        return { letter: 'F', points: 0 };
    }

    function round(value, places) {
        var factor = Math.pow(10, places);
        return Math.round(value * factor) / factor;
    }

    function round2(value) {
        return round(value, 2);
    }

    /* Marks still needed in `remaining` to reach `letter`.
       status: 'done'  - already secured, needs nothing
               'need'  - a reachable number of marks
               'out'   - cannot be reached with the marks that are left */
    function marksFor(course, letter) {
        var stats = courseStats(course);
        if (!stats.valid) { return { letter: letter, status: 'na', marks: 0 }; }

        var requiredPercent = minPercentFor(letter);
        var requiredMarks = (requiredPercent / 100) * stats.total;
        var gap = requiredMarks - stats.secured;

        if (gap <= NUM_EPS) {
            return { letter: letter, status: 'done', marks: 0 };
        }
        if (gap > stats.remaining + NUM_EPS) {
            return { letter: letter, status: 'out', marks: 0 };
        }
        var marks = Math.ceil(gap - NUM_EPS);
        if (marks > stats.remaining) { marks = stats.remaining; }
        return { letter: letter, status: 'need', marks: marks };
    }

    function courseStats(course) {
        var credits = num(course && course.credits);
        var total = num(course && course.total);
        var secured = num(course && course.secured);
        var remaining = num(course && course.remaining);

        var valid = total > 0 && credits > 0;
        var overTotal = valid && (secured + remaining > total + NUM_EPS);
        var ceilingMarks = Math.min(total, secured + remaining);

        var floorPercent = valid ? clampPercent((secured / total) * 100) : 0;
        var ceilingPercent = valid ? clampPercent((ceilingMarks / total) * 100) : 0;

        var floorGrade = gradeFor(floorPercent);
        var ceilingGrade = gradeFor(ceilingPercent);

        return {
            valid: valid,
            course: course || null,
            credits: credits,
            total: total,
            secured: secured,
            remaining: remaining,
            overTotal: overTotal,
            floorPercent: floorPercent,
            ceilingPercent: ceilingPercent,
            floorGrade: floorGrade,
            ceilingGrade: ceilingGrade,
            final: valid && remaining <= NUM_EPS
        };
    }

    function weightedGpa(rows) {
        var credits = 0;
        var points = 0;
        for (var i = 0; i < rows.length; i++) {
            credits += rows[i].credits;
            points += rows[i].points * rows[i].credits;
        }
        if (credits <= 0) { return null; }
        return round2(points / credits);
    }

    /* Full read of the student's current position. */
    function compute(courses, registeredHours) {
        var list = courses || [];
        var perCourse = [];
        var floorRows = [];
        var ceilingRows = [];
        var enteredHours = 0;
        var registered = num(registeredHours);
        var anyOver = false;

        for (var i = 0; i < list.length; i++) {
            var course = list[i];
            var stats = courseStats(course);
            if (!stats.valid) {
                perCourse.push({ index: i, stats: stats, needs: [], valid: false });
                continue;
            }
            if (stats.overTotal) { anyOver = true; }
            enteredHours += stats.credits;
            floorRows.push({ credits: stats.credits, points: stats.floorGrade.points });
            ceilingRows.push({ credits: stats.credits, points: stats.ceilingGrade.points });

            var needs = [];
            for (var t = 0; t < TARGETS.length; t++) {
                needs.push(marksFor(course, TARGETS[t]));
            }
            perCourse.push({ index: i, stats: stats, needs: needs, valid: true });
        }

        var hoursGap = registered > 0 ? round2(registered - enteredHours) : null;

        return {
            perCourse: perCourse,
            enteredHours: enteredHours,
            registeredHours: registered,
            hoursGap: hoursGap,
            hoursComplete: registered > 0 && Math.abs(hoursGap) < NUM_EPS,
            hoursOver: registered > 0 && enteredHours > registered + NUM_EPS,
            anyOverTotal: anyOver,
            gpaFloor: weightedGpa(floorRows),
            gpaCeiling: weightedGpa(ceilingRows),
            courseCount: floorRows.length
        };
    }

    /* Percentage a single course would land on if every course were held at
       `target`, but never below what is already banked and never above what
       the remaining marks allow. */
    function percentAtUniform(stats, target) {
        var p = target;
        if (p < stats.floorPercent) { p = stats.floorPercent; }
        if (p > stats.ceilingPercent) { p = stats.ceilingPercent; }
        return p;
    }

    function gpaAtUniform(statList, target) {
        var rows = [];
        for (var i = 0; i < statList.length; i++) {
            var stats = statList[i];
            rows.push({
                credits: stats.credits,
                points: gradeFor(percentAtUniform(stats, target)).points
            });
        }
        return weightedGpa(rows);
    }

    /* Reverse mode: what each course needs for a target GPA. */
    function reversePlan(courses, targetGpa) {
        var list = courses || [];
        var statList = [];
        for (var i = 0; i < list.length; i++) {
            var stats = courseStats(list[i]);
            if (stats.valid) { statList.push(stats); }
        }

        if (!statList.length) {
            return { possible: false, reason: 'no-courses', maxGpa: null, percent: 0, rows: [] };
        }

        var target = num(targetGpa);
        var maxGpa = weightedGpa(statList.map(function (s) {
            return { credits: s.credits, points: s.ceilingGrade.points };
        }));

        if (target > maxGpa + EPS) {
            return { possible: false, reason: 'out-of-reach', maxGpa: maxGpa, percent: 0, rows: [] };
        }

        /* Smallest uniform percentage whose weighted GPA still reaches the target. */
        var low = 0;
        var high = 100;
        for (var step = 0; step < 64; step++) {
            var mid = (low + high) / 2;
            var gpa = gpaAtUniform(statList, mid);
            if (gpa !== null && gpa + EPS >= target) { high = mid; } else { low = mid; }
        }
        var requiredPercent = high;

        var rows = [];
        for (var j = 0; j < statList.length; j++) {
            var st = statList[j];
            var neededPercent = percentAtUniform(st, requiredPercent);
            var gap = (neededPercent / 100) * st.total - st.secured;
            var status;
            var marks = 0;
            if (gap <= NUM_EPS) {
                status = 'done';
            } else if (gap >= st.remaining - NUM_EPS) {
                status = 'full';
                marks = st.remaining;
            } else {
                status = 'need';
                marks = Math.ceil(gap - NUM_EPS);
            }
            rows.push({
                index: j,
                stats: st,
                course: st.course,
                status: status,
                marks: marks,
                percent: neededPercent,
                grade: gradeFor(neededPercent)
            });
        }

        return {
            possible: true,
            reason: 'ok',
            target: round2(target),
            percent: round(requiredPercent, 2),
            maxGpa: maxGpa,
            gpaAtPercent: gpaAtUniform(statList, requiredPercent),
            rows: rows
        };
    }

    return {
        SCALE: SCALE,
        TARGETS: TARGETS,
        gradeFor: gradeFor,
        minPercentFor: minPercentFor,
        marksFor: marksFor,
        courseStats: courseStats,
        compute: compute,
        reversePlan: reversePlan,
        round2: round2
    };
}));
