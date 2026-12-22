# Portrait library

Drop AI-generated headshots here and list them in `library.json`. The game assigns them to politicians by gender and age. Until then, everyone uses drawn portraits.

    [{"file":"f_mid_01.png","g":"f","age":"mid"},{"file":"m_senior_01.png","g":"m","age":"senior"}]

- `g`: `f` or `m`. `age`: `young` (under 42), `mid` (42 to 59), `senior` (60 and over).
- Add `"cut": false` if the photo has its own background. Leave it out for PNGs with a clear background, so flags and offices show behind.
- Size: 800 x 1000, head and shoulders, eyes about 40% from the top.
- Start with 20 of each gender and age group, 120 in all. Names repeat faces after that.

Prompt to start from:

> Photorealistic official portrait of a fictional [age]-year-old [ethnicity] [woman/man], American elected official, head and shoulders, facing camera, warm confident expression, [navy/charcoal] tailored suit, soft studio key light from upper left, plain light grey background, 85mm lens, no text, not resembling any real person.

You can also load images inside the game: Studio, then "Load portrait set".
