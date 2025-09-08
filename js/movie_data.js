// This file simulates a database for movies, locations, and showtimes.
// In a real application, this data would come from a backend API.

const movies = [
    {
        id: 'm1',
        title: 'Avengers: Endgame',
        poster: 'https://tse4.mm.bing.net/th/id/OIP.nfEMVTdKvwQUi1EXVXi3pAHaK-?pid=Api&P=0&h=180',
        synopsis: 'Adrift in space with no food or water, Tony Stark sends a message to Pepper Potts as his oxygen supply starts to dwindle. Meanwhile, the remaining Avengers -- Thor, Black Widow, Captain America and Bruce Banner -- must figure out a way to bring back their vanquished allies for an epic showdown with Thanos -- the evil demigod who decimated the planet and the universe.',
        cast: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
        genre: 'Action, Sci-Fi',
        suggestions: ['m2', 'm3']
    },
    {
        id: 'm2',
        title: 'Monte Carlo',
        poster: 'https://tse2.mm.bing.net/th/id/OIP.QnKwEiZZZkmFD4cOKPOSuAHaK9?pid=Api&P=0&h=180',
        synopsis: 'Three young women vacationing in Paris find their trip transformed into a fairytale when one of them is mistaken for a British heiress.',
        cast: ['Selena Gomez', 'Leighton Meester', 'Katie Cassidy'],
        genre: 'Comedy, Romance',
        suggestions: ['m1', 'm4']
    },
    {
        id: 'm3',
        title: 'JAB WE MET',
        poster: 'https://tse4.mm.bing.net/th/id/OIP.KiawpQiCxZygwlnUO1bHpQHaLH?pid=Api&P=0&h=180',
        synopsis: 'A depressed businessman meets a lively woman on a train journey, and their lives intertwine in unexpected ways.',
        cast: ['Shahid Kapoor', 'Kareena Kapoor'],
        genre: 'Romance, Comedy',
        suggestions: ['m2', 'm5']
    },
    {
        id: 'm4',
        title: 'The Last: Naruto The Movie',
        poster: 'https://tse3.mm.bing.net/th/id/OIP.LeQoRd00F0qEhAcP_VQ7hwHaLH?pid=Api&P=0&h=180',
        synopsis: 'Two years after the Fourth Great Ninja War, Naruto Uzumaki must rescue Hinata Hyuga from a new enemy, Toneri Otsutsuki, who plans to destroy Earth.',
        cast: ['Junko Takeuchi', 'Nana Mizuki'],
        genre: 'Animation, Action',
        suggestions: ['m1', 'm3']
    },
    {
        id: 'm5',
        title: 'Demon Slayer: Infinity Castle Arc',
        poster: 'https://tse4.mm.bing.net/th/id/OIP.CegH_cNgKkxAxoilFpTRBAHaKe?pid=Api&P=0&h=180',
        synopsis: 'Tanjiro and his comrades face off against Muzan Kibutsuji and his Upper Rank demons in the Infinity Castle.',
        cast: ['Natsuki Hanae', 'Akari Kito'],
        genre: 'Animation, Action',
        suggestions: ['m3', 'm6']
    },
    {
        id: 'm6',
        title: 'Hey Jawani Hey Diwani',
        poster: 'https://tse4.mm.bing.net/th/id/OIP.sNQnpxwjQ84funVqsCp5-wHaJ7?pid=Api&P=0&h=180',
        synopsis: 'Naina, a shy medical student, transforms after a trekking trip with her former classmate Bunny and his friends.',
        cast: ['Ranbir Kapoor', 'Deepika Padukone'],
        genre: 'Romance, Drama',
        suggestions: ['m5', 'm7']
    },
    {
        id: 'm7',
        title: 'Emolo Homles',
        poster: 'https://tse4.mm.bing.net/th/id/OIP.Eq0gJxpO3jZanTocLF-OeAHaK-?pid=Api&P=0&h=180',
        synopsis: 'Enola Holmes, Sherlock Holmes\'s teenage sister, travels to London to find her missing mother but ends up on a thrilling adventure, unraveling a mystery that involves a missing lord.',
        cast: ['Millie Bobby Brown', 'Henry Cavill'],
        genre: 'Mystery, Adventure',
        suggestions: ['m6', 'm8']
    },
    {
        id: 'm8',
        title: 'MISSION IMPOSSIBLE',
        poster: 'https://tse1.mm.bing.net/th/id/OIP.P1XYfozFC0Fq5ple3McAmwHaLH?pid=Api&P=0&h=180',
        synopsis: 'Ethan Hunt and his team must track down a terrifying new weapon that threatens all of humanity before it falls into the wrong hands.',
        cast: ['Tom Cruise', 'Hayley Atwell'],
        genre: 'Action, Thriller',
        suggestions: ['m7', 'm1']
    }
];

const locations = [
    { id: 'loc1', name: 'New York' },
    { id: 'loc2', name: 'Los Angeles' },
    { id: 'loc3', name: 'Chicago' }
];

// This would be more complex in a real app, linking movies to specific showtimes in theaters
const showtimes = [
    // Example showtimes (simplified)
    { movieId: 'm1', locationId: 'loc1', time: '10:00 AM', theater: 'AMC Empire 25' },
    { movieId: 'm1', locationId: 'loc1', time: '01:00 PM', theater: 'Regal Union Square' },
    { movieId: 'm2', locationId: 'loc2', time: '07:00 PM', theater: 'TCL Chinese Theatre' },
];