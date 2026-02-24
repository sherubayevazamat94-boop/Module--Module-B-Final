const transport = [
    "ligne n°1", "ligne n°130", "bus n°20", "tramway n°3", // және т.б.
];

transport.sort((a, b) => {
    return a.localeCompare(b, undefined, { 
        numeric: true,      // Сандарды мәтін емес, сан ретінде салыстырады
        sensitivity: 'base' // Әріп регистріне қарамайды
    });
});

console.log(transport);