import io from 'socket.io-client';
let socketIo: any;

export default class Socket {
  getInstance = () => {
    if (socketIo == null) {
      socketIo = io(`${process.env.NEXT_PUBLIC_SOCKET_URL}`, {
        path: '/nftio',
        transports: ['polling'],
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
      });

      socketIo.on('connect', () => {
        console.log('connect=', 'connect');
      });

      socketIo.on('disconnect', () => {
        console.log('------------DISCONNECT-SOCKET------------');
      });

      socketIo.on('connect_error', (error: any) => {
        console.error('Connection error:', error);
      });
    }
    return socketIo;
  };
  removeInstance = () => {
    socketIo.disconnect()
    socketIo = null;
  };
}

// import { io, Socket as SocketIOClient } from 'socket.io-client';

// export default class Socket {
//   private static instance: SocketIOClient | null = null;

//   getInstance = (): SocketIOClient => {
//     if (Socket.instance === null) {
//       Socket.instance = io(`${process.env.NEXT_PUBLIC_SOCKET_URL}`, {
//         path: '/nftio',
//         transports: ['polling'],
//         reconnectionAttempts: 5,
//         reconnectionDelay: 1000,
//         reconnectionDelayMax: 5000,
//       });

//       Socket.instance.on('connect', () => {
//         console.log('Connected to socket');
//       });

//       Socket.instance.on('disconnect', () => {
//         console.log('------------DISCONNECT-SOCKET------------');
//       });

//       Socket.instance.on('connect_error', (error: any) => {
//         console.error('Connection error:', error);
//       });
//     }
//     return Socket.instance;
//   };

//   removeInstance = (): void => {
//     if (Socket.instance) {
//       Socket.instance.disconnect();
//       Socket.instance = null;
//     }
//   };
// }
