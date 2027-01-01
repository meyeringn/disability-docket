# Disability Docket

**Live:** https://meyeringn.github.io/disability-docket/

[![Share card for Disability Docket: an open file drawer of 14 folders, 10 stamped Heard, under the words Filed. Stamped. Then what?](og-image.png)](https://meyeringn.github.io/disability-docket/)

**Filed. Stamped. Then what?**

City Council can pass a resolution calling for a hearing on accessible housing, and everyone goes home feeling good. The Disability Docket checks what happened next. It follows Philadelphia City Council's disability bills, hearings and statements since 2020, one folder per file number, in English and Spanish.

It's built for Disabled Philadelphians first, and for the advocates, reporters and Council staff who work with them.

## What's in the drawer

- **14 hearings authorized, 10 found on the record**, with the date, committee and transcript where there is one. One more had a related hearing under a newer number, two have no hearing we could find, and one was authorized in November 2026.
- **Bills and the City Charter:** disability parking, sidewalks, and the 2023 vote that put the Office for People with Disabilities in the Charter.
- **Statements and special committees:** positions Council took, and who it asked to act.

Its sister site, [Still Waiting](https://meyeringn.github.io/still-waiting/), asks the same question about state bills in Harrisburg.

## How we decided

- **What's in:** items filed since January 2020 whose official title is about disability. We searched titles, then read every match by hand. What we left out is in [`data/reviewed.txt`](data/reviewed.txt).
- **What counts as a hearing:** the official record says "HEARING HELD", or a committee transcript exists for the date the item was listed. `hearing_basis` in the CSV says which.
- **"No hearing found" isn't "never held."** It means we couldn't find one in the records we checked. Council's public record has gaps.

## Limits

- A bill can matter a great deal to Disabled people and never say so in its title. The Transit Access Fund bill (260892) is one example.
- Honorary resolutions are left out.
- We checked that hearings and transcripts exist. We haven't summarized what was said in them.
- Listing an item isn't an endorsement.

**Know of a hearing we missed?** [Tell us](https://github.com/meyeringn/disability-docket/issues/new?template=data-error.yml). A flyer, a video link or a news story is enough to start.

## Data sources

- Council records and transcript index: [Center for Philadelphia's Urban Future, council](https://github.com/phila-urban-future/council) (CC BY 4.0), collected from [phila.legistar.com](https://phila.legistar.com) and [transcriptroom.org](https://www.transcriptroom.org)
- 2023 Charter vote: [Ballotpedia](https://ballotpedia.org/Philadelphia,_Pennsylvania,_Office_for_People_with_Disabilities_Charter_Amendment_(November_2023))
- **Data last verified:** December 31, 2026

Use the data: [`data/disability-docket.csv`](data/disability-docket.csv). A weekly check opens an issue when something new appears or moves. It never changes the site by itself.

## Run it

Open `index.html`, or `npm start`. There's nothing to install. `npm test` checks the data and the copy. See [CLAUDE.md](CLAUDE.md) for how to update the docket.

## Privacy

No account, no cookies, no AI or outside data calls while you read. GoatCounter counts page visits by path only.

## Who made this

Built by Nico Meyering with AI assistance from Claude. He's a Disabled civic technologist, and he chairs the Philadelphia Mayor's Commission on People with Disabilities. **This is a personal project. It doesn't speak for the Commission, the City, or any board he serves on.**

## License

Code: [MIT](LICENSE). Data: [CC BY 4.0](LICENSE-DATA.md).
