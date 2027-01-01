// Una canción por línea: año en que salió | artista | título. El año es el de la versión original, no el de reediciones
export const LISTA = `
1954|Bill Haley & His Comets|Rock Around the Clock
1956|Elvis Presley|Hound Dog
1956|Johnny Cash|I Walk the Line
1957|Elvis Presley|Jailhouse Rock
1957|Jerry Lee Lewis|Great Balls of Fire
1958|Chuck Berry|Johnny B. Goode
1958|Ritchie Valens|La Bamba
1960|Chubby Checker|The Twist
1961|Ben E. King|Stand By Me
1961|The Tokens|The Lion Sleeps Tonight
1962|The Beatles|Love Me Do
1963|Johnny Cash|Ring of Fire
1963|The Beatles|Twist and Shout
1964|Roy Orbison|Oh, Pretty Woman
1964|The Animals|The House of the Rising Sun
1964|The Kinks|You Really Got Me
1965|The Rolling Stones|(I Can't Get No) Satisfaction
1965|James Brown|I Got You (I Feel Good)
1965|The Beatles|Yesterday
1966|The Beach Boys|Good Vibrations
1966|The Rolling Stones|Paint It, Black
1967|Aretha Franklin|Respect
1967|The Doors|Light My Fire
1967|Van Morrison|Brown Eyed Girl
1967|Frankie Valli|Can't Take My Eyes Off You
1967|Louis Armstrong|What a Wonderful World
1968|The Beatles|Hey Jude
1968|Steppenwolf|Born to Be Wild
1969|Creedence Clearwater Revival|Bad Moon Rising
1969|Elvis Presley|Suspicious Minds
1969|Neil Diamond|Sweet Caroline
1969|The Jackson 5|I Want You Back
1970|The Beatles|Let It Be
1970|Black Sabbath|Paranoid
1971|John Lennon|Imagine
1971|Led Zeppelin|Stairway to Heaven
1971|John Denver|Take Me Home, Country Roads
1971|Bill Withers|Ain't No Sunshine
1972|Elton John|Rocket Man
1972|Stevie Wonder|Superstition
1972|Deep Purple|Smoke on the Water
1973|Bob Dylan|Knockin' on Heaven's Door
1973|Dolly Parton|Jolene
1974|ABBA|Waterloo
1974|Lynyrd Skynyrd|Sweet Home Alabama
1974|Carl Douglas|Kung Fu Fighting
1975|Queen|Bohemian Rhapsody
1975|ABBA|Mamma Mia
1976|ABBA|Dancing Queen
1976|Eagles|Hotel California
1976|Boney M.|Daddy Cool
1977|Bee Gees|Stayin' Alive
1977|Queen|We Will Rock You
1977|Fleetwood Mac|Dreams
1977|David Bowie|Heroes
1978|Village People|Y.M.C.A.
1978|Gloria Gaynor|I Will Survive
1978|Boney M.|Rasputin
1978|Earth, Wind & Fire|September
1979|Michael Jackson|Don't Stop 'Til You Get Enough
1979|ABBA|Gimme! Gimme! Gimme!
1979|AC/DC|Highway to Hell
1979|Pink Floyd|Another Brick in the Wall, Pt. 2
1979|The Buggles|Video Killed the Radio Star
1979|The Clash|London Calling
1980|AC/DC|Back in Black
1980|Queen|Another One Bites the Dust
1980|Blondie|Call Me
1981|Journey|Don't Stop Believin'
1981|Soft Cell|Tainted Love
1981|Queen|Under Pressure
1982|Toto|Africa
1982|Survivor|Eye of the Tiger
1982|Culture Club|Do You Really Want to Hurt Me
1983|Eurythmics|Sweet Dreams (Are Made of This)
1983|Cyndi Lauper|Girls Just Want to Have Fun
1983|The Police|Every Breath You Take
1983|Bonnie Tyler|Total Eclipse of the Heart
1983|Nena|99 Luftballons
1983|Irene Cara|Flashdance... What a Feeling
1984|Wham!|Wake Me Up Before You Go-Go
1984|Wham!|Last Christmas
1984|Queen|I Want to Break Free
1984|Alphaville|Forever Young
1984|Ray Parker Jr.|Ghostbusters
1984|Prince|Purple Rain
1984|Madonna|Like a Virgin
1985|a-ha|Take On Me
1985|Dire Straits|Money for Nothing
1985|Tears for Fears|Everybody Wants to Rule the World
1985|Simple Minds|Don't You (Forget About Me)
1986|Europe|The Final Countdown
1986|Bon Jovi|Livin' on a Prayer
1986|The Bangles|Walk Like an Egyptian
1987|Rick Astley|Never Gonna Give You Up
1987|Whitney Houston|I Wanna Dance with Somebody
1987|Guns N' Roses|Sweet Child O' Mine
1987|Michael Jackson|Smooth Criminal
1987|Bill Medley|(I've Had) The Time of My Life
1988|Tracy Chapman|Fast Car
1988|Bobby McFerrin|Don't Worry, Be Happy
1989|Madonna|Like a Prayer
1989|The B-52's|Love Shack
1989|Kaoma|Lambada
1989|Technotronic|Pump Up the Jam
1990|MC Hammer|U Can't Touch This
1990|Vanilla Ice|Ice Ice Baby
1990|Sinéad O'Connor|Nothing Compares 2 U
1990|Depeche Mode|Enjoy the Silence
1990|SNAP!|The Power
1991|Nirvana|Smells Like Teen Spirit
1991|R.E.M.|Losing My Religion
1991|Metallica|Enter Sandman
1991|Michael Jackson|Black or White
1992|Whitney Houston|I Will Always Love You
1992|Radiohead|Creep
1992|SNAP!|Rhythm Is a Dancer
1992|Rage Against the Machine|Killing in the Name
1993|Haddaway|What Is Love
1993|Corona|The Rhythm of the Night
1993|Culture Beat|Mr. Vain
1994|The Cranberries|Zombie
1994|Mariah Carey|All I Want for Christmas Is You
1994|Green Day|Basket Case
1994|Oasis|Live Forever
1995|Oasis|Wonderwall
1995|Coolio|Gangsta's Paradise
1995|Alanis Morissette|Ironic
1995|Pulp|Common People
1996|Spice Girls|Wannabe
1996|Gala|Freed from Desire
1996|Fugees|Killing Me Softly With His Song
1997|Aqua|Barbie Girl
1997|Hanson|MMMBop
1997|Natalie Imbruglia|Torn
1997|Backstreet Boys|Everybody (Backstreet's Back)
1997|Daft Punk|Around the World
1997|Céline Dion|My Heart Will Go On
1997|The Verve|Bitter Sweet Symphony
1998|Britney Spears|...Baby One More Time
1998|Cher|Believe
1998|Stardust|Music Sounds Better with You
1998|Goo Goo Dolls|Iris
1998|Aerosmith|I Don't Want to Miss a Thing
1998|The Offspring|Pretty Fly (For a White Guy)
1998|Vengaboys|We Like to Party!
1999|Backstreet Boys|I Want It That Way
1999|Lou Bega|Mambo No. 5
1999|Red Hot Chili Peppers|Californication
1999|blink-182|All the Small Things
1999|TLC|No Scrubs
1999|Santana|Smooth
1999|Dr. Dre|Still D.R.E.
1999|Ricky Martin|Livin' la Vida Loca
2000|Bon Jovi|It's My Life
2000|Britney Spears|Oops!... I Did It Again
2000|Eminem|The Real Slim Shady
2000|Coldplay|Yellow
2000|Daft Punk|One More Time
2000|Modjo|Lady (Hear Me Tonight)
2000|*NSYNC|Bye Bye Bye
2001|Kylie Minogue|Can't Get You Out of My Head
2001|Shakira|Whenever, Wherever
2001|Gorillaz|Clint Eastwood
2001|System of a Down|Chop Suey!
2001|Nickelback|How You Remind Me
2001|Destiny's Child|Survivor
2002|Eminem|Lose Yourself
2002|Las Ketchup|Aserejé
2002|Avril Lavigne|Complicated
2002|t.A.T.u.|All the Things She Said
2002|Nelly|Hot in Herre
2002|Coldplay|The Scientist
2003|Beyoncé|Crazy in Love
2003|The White Stripes|Seven Nation Army
2003|OutKast|Hey Ya!
2003|Evanescence|Bring Me to Life
2003|50 Cent|In Da Club
2003|The Killers|Mr. Brightside
2003|O-Zone|Dragostea Din Tei
2003|The Black Eyed Peas|Where Is the Love?
2004|Usher|Yeah!
2004|Green Day|American Idiot
2004|Franz Ferdinand|Take Me Out
2004|Daddy Yankee|Gasolina
2005|The Pussycat Dolls|Don't Cha
2005|Madonna|Hung Up
2005|Gorillaz|Feel Good Inc.
2005|Shakira|La Tortura
2005|Daniel Powter|Bad Day
2005|Arctic Monkeys|I Bet You Look Good on the Dancefloor
2006|Shakira|Hips Don't Lie
2006|Gnarls Barkley|Crazy
2006|Amy Winehouse|Rehab
2006|Nelly Furtado|Maneater
2006|Justin Timberlake|SexyBack
2007|Rihanna|Umbrella
2007|Timbaland|Apologize
2007|MIKA|Grace Kelly
2007|Avril Lavigne|Girlfriend
2008|Katy Perry|I Kissed a Girl
2008|Coldplay|Viva la Vida
2008|Lady Gaga|Poker Face
2008|Kings of Leon|Sex on Fire
2008|Beyoncé|Single Ladies (Put a Ring on It)
2009|The Black Eyed Peas|I Gotta Feeling
2009|Lady Gaga|Bad Romance
2009|Ke$ha|TiK ToK
2009|JAY-Z|Empire State of Mind
2009|Miley Cyrus|Party in the U.S.A.
2009|Stromae|Alors on danse
2010|Shakira|Waka Waka (This Time for Africa)
2010|Adele|Rolling in the Deep
2010|Eminem|Love the Way You Lie
2010|Bruno Mars|Just the Way You Are
2010|Don Omar|Danza Kuduro
2010|Rihanna|Only Girl (In the World)
2011|LMFAO|Party Rock Anthem
2011|Gotye|Somebody That I Used to Know
2011|Avicii|Levels
2011|Rihanna|We Found Love
2011|Carly Rae Jepsen|Call Me Maybe
2011|Michel Teló|Ai Se Eu Te Pego
2011|M83|Midnight City
2011|Maroon 5|Moves Like Jagger
2011|One Direction|What Makes You Beautiful
2012|PSY|Gangnam Style
2012|Macklemore & Ryan Lewis|Thrift Shop
2012|Icona Pop|I Love It
2012|Bruno Mars|Locked Out of Heaven
2012|Swedish House Mafia|Don't You Worry Child
2013|Daft Punk|Get Lucky
2013|Avicii|Wake Me Up
2013|Miley Cyrus|Wrecking Ball
2013|Lorde|Royals
2013|Pharrell Williams|Happy
2013|Arctic Monkeys|Do I Wanna Know?
2013|Katy Perry|Roar
2014|Taylor Swift|Shake It Off
2014|Mark Ronson|Uptown Funk
2014|Enrique Iglesias|Bailando
2014|Clean Bandit|Rather Be
2014|Meghan Trainor|All About That Bass
2014|Ed Sheeran|Thinking Out Loud
2015|Adele|Hello
2015|The Weeknd|Can't Feel My Face
2015|Justin Bieber|Sorry
2015|Major Lazer|Lean On
2015|Drake|Hotline Bling
2016|The Chainsmokers|Closer
2016|Drake|One Dance
2016|Rihanna|Work
2016|Justin Timberlake|CAN'T STOP THE FEELING!
2016|The Weeknd|Starboy
2017|Luis Fonsi|Despacito
2017|Ed Sheeran|Shape of You
2017|Dua Lipa|New Rules
2017|Camila Cabello|Havana
2017|Kendrick Lamar|HUMBLE.
2017|Imagine Dragons|Believer
2018|Lady Gaga|Shallow
2018|Ariana Grande|thank u, next
2018|Childish Gambino|This Is America
2018|Calvin Harris|One Kiss
2018|Travis Scott|SICKO MODE
2019|Billie Eilish|bad guy
2019|Tones And I|Dance Monkey
2019|The Weeknd|Blinding Lights
2019|Harry Styles|Watermelon Sugar
2019|Dua Lipa|Don't Start Now
2019|ROSALÍA|Con Altura
2020|BTS|Dynamite
2020|Cardi B|WAP
2020|Dua Lipa|Levitating
2020|Miley Cyrus|Midnight Sky
2020|Bad Bunny|DÁKITI
2021|Olivia Rodrigo|good 4 u
2021|The Kid LAROI|STAY
2021|Lil Nas X|INDUSTRY BABY
2021|Elton John|Cold Heart
2021|Adele|Easy On Me
2022|Harry Styles|As It Was
2022|Taylor Swift|Anti-Hero
2022|ROSALÍA|DESPECHÁ
2022|Sam Smith|Unholy
2022|Bizarrap|Quevedo: Bzrp Music Sessions, Vol. 52
2022|Bad Bunny|Tití Me Preguntó
2023|Miley Cyrus|Flowers
2023|Bizarrap|Shakira: Bzrp Music Sessions, Vol. 53
2023|Dua Lipa|Dance The Night
2023|Olivia Rodrigo|vampire
2023|Jung Kook|Seven
2024|Sabrina Carpenter|Espresso
2024|Beyoncé|TEXAS HOLD 'EM
2024|Billie Eilish|BIRDS OF A FEATHER
2024|Benson Boone|Beautiful Things
2024|Kendrick Lamar|Not Like Us
2024|Chappell Roan|Good Luck, Babe!
2024|ROSÉ|APT.
2024|Lady Gaga|Die With A Smile
2025|Lady Gaga|Abracadabra
2025|Alex Warren|Ordinary
2025|HUNTR/X|Golden
2025|Bad Bunny|DtMF
2025|Taylor Swift|The Fate of Ophelia
2025|Sabrina Carpenter|Manchild
`.trim().split('\n').map((l) => { const [y, a, t] = l.split('|'); return { y: +y, a, t, k: a + '|' + t }; });
