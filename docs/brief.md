# Project brief

Members: Lisa & Hirono
The short description of your site: who it is for and what it does. Its reader has never seen your
site, so write what a stranger needs to understand it. Keep the brief
to one page; the details belong in `docs/requirements.md`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## What the site is for

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the promise the site makes as one sentence, in the form given below. The
sentence names no feature and no product. Then describe the organisation or topic the site is about.
Choose a real organisation only if it knows about the project and agrees.

**Example:** Millbrook Library's events help people in the city to reserve a seat at a free event,
so that the library knows before each event how many people are coming. Millbrook Library is a
made-up city library. It runs author talks, a reading group and story hours for children.

</td></tr></table>

- **The promise:** TaalBuddy helps students who want to practice a language to book a one hour session with a student tutor. It also helps tutors to know beforehand if, who, and when someone is comming.
- **Who runs it:** A made-up student group a Ghent University, but they get some help from the University as well.
- **What it offers:** Free one hour language sessions online or in person, one-to-one with a student tutor
- **Real or made up:** Made up

## Its users

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per kind of user. Two or three kinds are enough.

A team fills in the two other tables too: two comparable sites that serve similar users, and the
questions the team cannot answer yet. Working alone, you may delete those two tables.

**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has
a place. The events coordinator opens the reservations of an event, so that she knows how many chairs
to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to
count them at two events.

</td></tr></table>

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| Emma, an exchange student who wants to learn basic Dutch | Find a tutor by language and level, and book a session| A booked session, with date, time and place |
| A tutor | Sees who booked a session | Knows who is coming, what time and place |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| https://www.tandem.net | 12/12-2026 | We learned how you can incorporate other features to you website or app, that suits the our idea. For example, they have a messaging feature where you cant chat with other people in there language. That is something we would want to add in the feature |
| https://www.taalcafemundial.gent/ | 12/12-2026| Its similar to our ide, but in a bigger scale with more people. It is also free, but they ask you to register in advance. Group session similar like this is something else we would like to add in the feature, so more students can practice together. |

| What we do not know yet | How and when we will find out |
| --- | --- |
| Whether students prefer sessions online or in person | We ask five students before we build the booking, and ask again in the first usability test (D6  |

## The two tasks, ranked

<table width="100%"><tr></tr><tr><td>

**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each
task as an action, with its type. The four types:
- **Informational:** the user finds and understands something.
- **Transactional:** the user sends something that the site saves, such as a reservation.
- **Application:** the user does ongoing work on information that changes.
- **Platform:** users create content and interact with each other.

Your two tasks have different types, and at least one is transactional. For each task, say what users
lose when it fails. Then say in two or three sentences why task 1 must work first.

**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an
event that still had a seat, and the user sees an honest confirmation. When it fails, the library
does not know how many people are coming. 2. Find the events of this month that suit you
(informational). Outcome: the user knows the date, the place and the age group of each event. When it
fails, a user can still ask at the library's desk. Reserving must work first, because nothing else
tells the library how many people are coming.

</td></tr></table>

1. **Task 1 (the primary task):** Book a language tutoring session
   - **Type:** Transactional
   - **Outcome:** The booking is saved for a session that was still free, and the student gets a confirmation with the date, time and place
   - **When it fails:** The student cant book, and tutors don't know who is coming
2. **Task 2:** Find the right tutor by language and level
   - **Type:** Transactional 
   - **Outcome:** The student knows which tutors teach the language they want, and at what level.
   - **When it fails:** A student might book the wrong tutor, or give up

**Why task 1 must work first:** Without booking, the service has no sessions at all. A student who cant filter tutors can still read the list. Booking is what tells tutors who is coming

## Constraints

<table width="100%"><tr></tr><tr><td>

**Guidance.** A constraint must hold whatever is built. The first three lines below are the
project's own limits: keep them. In the last line, add what the organisation can and cannot do, in
people, time and budget. If you have nothing to add, write "None".

**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.

</td></tr></table>

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- Two team members.

## Not in this version

<table width="100%"><tr></tr><tr><td>

**Guidance.** List what you decided to leave out, so that nobody mistakes it for something
forgotten. Give each item its reason, and the condition under which you would look at it again. Two
or three rows are usual.

**Example:** No waiting list for full events: we found no need for one yet. We look at it again if
events are full more than a week before they take place.

</td></tr></table>

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Group sessions| One-to-one sessions keep the booking simple and easy to arrange| When tutors cannot meet the demand with one-to-one session. |
| Chat between learners and tutors | It needs accounts, moderation and safe handling of messages, and the project allows test data only | Several learners or tutors ask for it, and we have time to add accounts |
