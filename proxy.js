'use strict';

const express = require('express');
const path = require('node:path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const app = express();
const PORT = 3000;

app.use(express.json());

const PROTO_PATH = path.join(__dirname, 'hello.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const helloProto = grpc.loadPackageDefinition(packageDefinition).hello;

const grpcClient = new helloProto.Greeter(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

app.get('/', (req, res) => {
  res.json({
    message: 'Reverse proxy HTTP vers service gRPC',
    endpoint: 'POST /hello',
    grpcServer: 'localhost:50051'
  });
});

app.post('/hello', (req, res) => {
  const name = req.body.name || 'inconnu';

  grpcClient.sayHello({ name }, (err, response) => {
    if (err) {
      return res.status(500).json({
        error: 'Erreur lors de l’appel au service gRPC',
        details: err.message
      });
    }

    res.json({
      message: response.message
    });
  });
});

app.listen(PORT, () => {
  console.log(`Reverse proxy démarré sur http://localhost:${PORT}`);
});