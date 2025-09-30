const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Servir archivos estáticos
app.use(express.static('public'));

// Lista extensa de jugadores de fútbol famosos (actuales y históricos)
const footballPlayers = [
    // SÚPER ESTRELLAS ACTUALES
    'Messi', 'Cristiano Ronaldo', 'Mbappé', 'Neymar', 'Haaland', 'Salah', 'De Bruyne', 'Modric', 'Lewandowski', 'Benzema',
    'Bellingham', 'Vinicius Jr', 'Pedri', 'Gavi', 'Foden', 'Saka', 'Musiala', 'Tchouaméni', 'Camavinga', 'Griezmann',
    'Kane', 'Son', 'Mané', 'Mahrez', 'Sterling', 'Rashford', 'Sancho', 'Mount', 'Rice', 'Trent', 'Robertson',
    'Van Dijk', 'Dias', 'Rudiger', 'Alaba', 'Hakimi', 'Cancelo', 'Courtois', 'Lukaku', 'Aubameyang', 'Firmino',
    'Alisson', 'Fabinho', 'Henderson', 'Eriksen', 'Alli', 'Maguire', 'Shaw', 'Pogba', 'Bruno Fernandes', 'Rashford',
    
    // LEYENDAS HISTÓRICAS MUNDIALES
    'Pelé', 'Maradona', 'Cruyff', 'Beckenbauer', 'Zidane', 'Ronaldinho', 'Ronaldo Nazario', 'Kaká', 'Rivaldo', 'Romário',
    'Bebeto', 'Adriano', 'Robinho', 'Coutinho', 'Maldini', 'Baresi', 'Cannavaro', 'Nesta', 'Buffon', 'Totti',
    'Del Piero', 'Pirlo', 'Gattuso', 'Inzaghi', 'Schweinsteiger', 'Lahm', 'Klose', 'Müller', 'Kroos', 'Özil',
    'Götze', 'Reus', 'Neuer', 'Hummels', 'Xavi', 'Iniesta', 'Busquets', 'Puyol', 'Piqué', 'Ramos',
    'Casillas', 'Raúl', 'Míchel', 'Hierro', 'Henry', 'Vieira', 'Makelele', 'Deschamps', 'Thuram', 'Lizarazu',
    'Barthez', 'Trezeguet', 'Anelka', 'Figo', 'Rui Costa', 'Deco', 'Carvalho', 'Pepe', 'Quaresma', 'Nani',
    'Moutinho', 'Bernardo Silva', 'Van Persie', 'Robben', 'Sneijder', 'Van der Vaart', 'Huntelaar', 'Kuyt',
    'Van Nistelrooy', 'Seedorf', 'Davids', 'Cocu', 'Torres', 'Villa', 'Suárez', 'Cavani', 'Forlán', 'Recoba',
    'Aguero', 'Tevez', 'Mascherano', 'Verón', 'Crespo', 'Drogba', 'Eto\'o', 'Essien', 'Pires', 'Wiltord',
    'Shevchenko', 'Ibrahimovic', 'Zlatan', 'Larsson', 'Ljungberg', 'Bale', 'Hazard', 'Aubameyang', 'Mané', 'Salah',
    
    // ESTRELLAS INTERNACIONALES FAMOSAS
    'Benzema', 'Karim Benzema', 'Modric', 'Luka Modric', 'Ramos', 'Sergio Ramos', 'Courtois', 'Thibaut Courtois',
    'De Bruyne', 'Kevin De Bruyne', 'Lukaku', 'Romelu Lukaku', 'Aubameyang', 'Pierre-Emerick Aubameyang',
    'Mané', 'Sadio Mané', 'Salah', 'Mohamed Salah', 'Firmino', 'Roberto Firmino', 'Van Dijk', 'Virgil van Dijk',
    'Alisson', 'Alisson Becker', 'Fabinho', 'Fabinho Tavares', 'Henderson', 'Jordan Henderson', 'Sterling', 'Raheem Sterling',
    'Kane', 'Harry Kane', 'Son', 'Heung-min Son', 'Alli', 'Dele Alli', 'Eriksen', 'Christian Eriksen', 'Maguire', 'Harry Maguire',
    'Shaw', 'Luke Shaw', 'Pogba', 'Paul Pogba', 'Bruno Fernandes', 'Rashford', 'Marcus Rashford', 'Sancho', 'Jadon Sancho',
    'Mount', 'Mason Mount', 'Rice', 'Declan Rice', 'Trent', 'Trent Alexander-Arnold', 'Robertson', 'Andy Robertson',
    'Van Dijk', 'Virgil van Dijk', 'Dias', 'Rúben Dias', 'Rudiger', 'Antonio Rüdiger', 'Alaba', 'David Alaba',
    'Hakimi', 'Achraf Hakimi', 'Cancelo', 'João Cancelo', 'Courtois', 'Thibaut Courtois', 'Lukaku', 'Romelu Lukaku',
    
    // LEYENDAS DE CLUBES FAMOSOS
    'Messi', 'Lionel Messi', 'Cristiano Ronaldo', 'CR7', 'Mbappé', 'Kylian Mbappé', 'Neymar', 'Neymar Jr', 'Haaland', 'Erling Haaland',
    'Salah', 'Mohamed Salah', 'De Bruyne', 'Kevin De Bruyne', 'Modric', 'Luka Modric', 'Lewandowski', 'Robert Lewandowski',
    'Benzema', 'Karim Benzema', 'Bellingham', 'Jude Bellingham', 'Vinicius Jr', 'Vinicius Junior', 'Pedri', 'Pedri González',
    'Gavi', 'Pablo Gavi', 'Foden', 'Phil Foden', 'Saka', 'Bukayo Saka', 'Musiala', 'Jamal Musiala', 'Tchouaméni', 'Aurélien Tchouaméni',
    'Camavinga', 'Eduardo Camavinga', 'Griezmann', 'Antoine Griezmann', 'Kane', 'Harry Kane', 'Son', 'Heung-min Son',
    'Mané', 'Sadio Mané', 'Mahrez', 'Riyad Mahrez', 'Sterling', 'Raheem Sterling', 'Rashford', 'Marcus Rashford',
    'Sancho', 'Jadon Sancho', 'Mount', 'Mason Mount', 'Rice', 'Declan Rice', 'Trent', 'Trent Alexander-Arnold',
    'Robertson', 'Andy Robertson', 'Van Dijk', 'Virgil van Dijk', 'Dias', 'Rúben Dias', 'Rudiger', 'Antonio Rüdiger',
    'Alaba', 'David Alaba', 'Hakimi', 'Achraf Hakimi', 'Cancelo', 'João Cancelo', 'Courtois', 'Thibaut Courtois',
    'Lukaku', 'Romelu Lukaku', 'Aubameyang', 'Pierre-Emerick Aubameyang', 'Firmino', 'Roberto Firmino', 'Alisson', 'Alisson Becker',
    'Fabinho', 'Fabinho Tavares', 'Henderson', 'Jordan Henderson', 'Eriksen', 'Christian Eriksen', 'Alli', 'Dele Alli'
];

// Estructura de salas
const rooms = {}; // { roomCode: { players: [], roles: {}, gameState: 'lobby' | 'started' | 'voting' | 'ended', maxPlayers: number } }

io.on('connection', (socket) => {
    console.log('Usuario conectado:', socket.id);

    // Crear sala
    socket.on('createRoom', (data) => {
        const { roomCode, playerName, maxPlayers } = data;
        if (!rooms[roomCode]) {
            rooms[roomCode] = { players: [], roles: {}, gameState: 'lobby', maxPlayers: maxPlayers };
            socket.join(roomCode);
            rooms[roomCode].players.push({ id: socket.id, name: playerName });
            socket.emit('joined', { roomCode, players: rooms[roomCode].players, maxPlayers, isCreator: true });
            io.to(roomCode).emit('playerList', { players: rooms[roomCode].players, maxPlayers });
        } else {
            socket.emit('error', 'Sala ya existe');
        }
    });

    // Unirse a sala existente
    socket.on('joinRoom', (data) => {
        const { roomCode, playerName } = data;
        if (!rooms[roomCode]) {
            socket.emit('error', 'Sala no existe');
            return;
        }
        
        if (rooms[roomCode].players.length >= rooms[roomCode].maxPlayers) {
            socket.emit('error', 'Sala llena');
            return;
        }
        
        if (rooms[roomCode].gameState !== 'lobby') {
            socket.emit('error', 'Juego ya iniciado');
            return;
        }

        socket.join(roomCode);
        rooms[roomCode].players.push({ id: socket.id, name: playerName });
        socket.emit('joined', { roomCode, players: rooms[roomCode].players, maxPlayers: rooms[roomCode].maxPlayers, isCreator: false });
        io.to(roomCode).emit('playerList', { players: rooms[roomCode].players, maxPlayers: rooms[roomCode].maxPlayers });

        // Iniciar juego automáticamente si se alcanzó el número de jugadores
        if (rooms[roomCode].players.length === rooms[roomCode].maxPlayers) {
            startGame(roomCode);
        }
    });

    // Función para iniciar juego
    function startGame(roomCode) {
        console.log('startGame llamado para sala:', roomCode);
        const room = rooms[roomCode];
        if (!room) {
            console.log('Sala no encontrada');
            return;
        }
        if (room.players.length < 2) {
            console.log('No hay suficientes jugadores:', room.players.length);
            return;
        }

        console.log('Asignando roles para', room.players.length, 'jugadores');
        // Asignar roles
        const numImpostors = room.players.length > 5 ? 2 : 1;
        const shuffledPlayers = [...room.players].sort(() => Math.random() - 0.5);
        const impostorIndices = shuffledPlayers.slice(0, numImpostors).map(p => p.id);
        
        // Elegir un jugador de fútbol para todos los crew
        const selectedPlayer = footballPlayers[Math.floor(Math.random() * footballPlayers.length)];
        console.log('Jugador seleccionado:', selectedPlayer);

        room.roles = {};
        room.players.forEach(player => {
            if (impostorIndices.includes(player.id)) {
                room.roles[player.id] = 'Impostor';
            } else {
                room.roles[player.id] = selectedPlayer; // Todos los crew tienen el mismo jugador
            }
        });

        console.log('Roles asignados:', room.roles);
        room.gameState = 'started';
        io.to(roomCode).emit('gameStarted', { roles: room.roles }); // Cada uno ve solo su rol
        console.log('gameStarted emitido');
    }

    // Enviar mensaje (frase sobre jugador)
    socket.on('sendMessage', (data) => {
        const { roomCode, message } = data;
        const room = rooms[roomCode];
        if (room) {
            const player = room.players.find(p => p.id === socket.id);
            const playerName = player ? player.name : 'Anónimo';
            io.to(roomCode).emit('newMessage', { name: playerName, message });
        }
    });

    // Sistema de votación eliminado

    // Nueva ronda manual
    socket.on('newRound', (roomCode) => {
        console.log('Nueva ronda solicitada para sala:', roomCode);
        const room = rooms[roomCode];
        if (room && room.players.length >= 2) {
            console.log('Iniciando nueva ronda con', room.players.length, 'jugadores');
            // Limpiar roles
            delete room.roles;
            
            // Iniciar nueva partida automáticamente con los mismos jugadores
            startGame(roomCode);
        } else {
            console.log('No se puede iniciar nueva ronda:', room ? 'Sala no encontrada' : 'No hay suficientes jugadores');
        }
    });

    socket.on('disconnect', () => {
        // Remover jugador de salas
        Object.keys(rooms).forEach(roomCode => {
            const room = rooms[roomCode];
            room.players = room.players.filter(p => p.id !== socket.id);
            if (room.players.length === 0) delete rooms[roomCode];
            else io.to(roomCode).emit('playerList', room.players);
        });
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor en puerto ${PORT}`);
    console.log(`Accede a: http://localhost:${PORT}`);
});