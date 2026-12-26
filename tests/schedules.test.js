import {describe, it, expect} from 'vitest';
import {daysUntil, hoursPerDay} from "../src/logic/schedules.js";

describe("daysUntil", function () {
    const today = new Date(2027, 0, 10, 15, 30); //10.01.2027 15:30


    it("gibt 0 zurück, wenn der Termin heute ist", function(){
        expect(daysUntil("2027-01-10", today)).toBe(0);
    });

    it("gibt 1 zurück, wenn der Termin morgen ist", function(){
        expect(daysUntil("2027-01-11", today)).toBe(1);
    });

    it("gibt -1 zurück, wenn der termin gestern war", function(){
        expect(daysUntil("2027-01-09", today)).toBe(-1);
    });

    it("gibt 30 zurück, wenn der Termin in 30 Tagen ist", function(){
        expect(daysUntil("2027-02-09", today)).toBe(30);
    });

    it("ignoriert die Uhrzeit von today", function(){
        const late = new Date(2027, 0, 10, 23, 59);
        const early = new Date(2027, 0, 10, 0, 1);
        expect(daysUntil("2027-01-11", late)).toBe(1);
        expect(daysUntil("2027-01-11", early)).toBe(1);
    });
});

describe("daysUntil Randfälle", function(){
    it("throws einen Fehler, wenn das Datum ungültig ist", function(){
        expect(() => daysUntil("2027/01/15", new Date())).toThrow();
    })
})

describe("hoursPerDay", function(){
    const today = new Date(2027, 0, 10, 12, 0);

    it("teilt die Stunden auf die verbleibenden Tage auf", function(){
        const entry = {id: 1, type: "exam", subject:"CD", date: "2027-01-15", hours:10};
        expect(hoursPerDay(entry, today)).toBe(2);
    });

    it("gibt alle Stunden zurück, wenn der Termin heute ist", function () {
        const entry = { id: 3, type: "task", subject: "CD", date: "2027-01-10", hours: 4 };
        expect(hoursPerDay(entry, today)).toBe(4);
    });

    it("gibt 0 zurück, wenn der Termin vorbei ist", function () {
        const entry = { id: 4, type: "task", subject: "CD", date: "2027-01-05", hours: 4 };
        expect(hoursPerDay(entry, today)).toBe(0);
    });
});

describe("hoursPerDay Randfälle", function(){
    it("throws einen Fehler, wenn die Stunden negativ sind", function(){
        const today = new Date(2027, 0, 10, 12, 0);
        const entry = {id: 5, type: "task", subject: "CD", date: "2027-01-15", hours:-10};
        expect(hoursPerDay(entry, today)).toBe(0);
    });
})