const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const servicios = [
  {
    id: 1,
    nombre: 'Apertura de cuenta',
    descripcion: 'Solicitud de cuenta de ahorros o corriente para nuevos clientes.',
    cupos: 5,
    horario: '8:00 a.m. - 3:00 p.m.'
  },
  {
    id: 2,
    nombre: 'Retiro por ventanilla',
    descripcion: 'Retiro de efectivo presentando documento de identidad.',
    cupos: 8,
    horario: '8:00 a.m. - 4:00 p.m.'
  },
  {
    id: 3,
    nombre: 'Depósito',
    descripcion: 'Consignación de dinero a cuentas bancarias en caja.',
    cupos: 10,
    horario: '8:00 a.m. - 4:00 p.m.'
  },
  {
    id: 4,
    nombre: 'Asesoría de créditos',
    descripcion: 'Información y orientación sobre créditos personales.',
    cupos: 3,
    horario: '9:00 a.m. - 2:00 p.m.'
  },
  {
    id: 5,
    nombre: 'Pago de tarjeta',
    descripcion: 'Pago y consulta de obligaciones de tarjeta de crédito.',
    cupos: 0,
    horario: '8:00 a.m. - 1:00 p.m.'
  },
  {
    id: 6,
    nombre: 'Atención preferencial',
    descripcion: 'Atención prioritaria para adultos mayores y población prioritaria.',
    cupos: 4,
    horario: '8:00 a.m. - 12:00 p.m.'
  }
];

const turnos = [];

app.get('/api/servicios', (req, res) => {
  res.json(servicios);
});

app.get('/api/servicios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const servicio = servicios.find(s => s.id === id);

  if (!servicio) {
    return res.status(404).json({ mensaje: 'Servicio no encontrado' });
  }

  res.json(servicio);
});

app.post('/api/turnos', (req, res) => {
  const { nombre, documento, servicioId } = req.body;

  if (!nombre || !documento || !servicioId) {
    return res.status(400).json({ mensaje: 'Faltan campos requeridos' });
  }

  const servicio = servicios.find(s => s.id === servicioId);

  if (!servicio) {
    return res.status(404).json({ mensaje: 'Servicio no existe' });
  }

  if (servicio.cupos === 0) {
    return res.status(400).json({ mensaje: 'Sin cupos disponibles' });
  }

  const nuevoTurno = {
    id: turnos.length + 1,
    nombre,
    documento,
    servicio: servicio.nombre,
    hora: new Date().toLocaleTimeString(),
  };

  turnos.push(nuevoTurno);

  res.status(201).json({
    mensaje: 'Turno creado correctamente',
    turno: nuevoTurno
  });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});