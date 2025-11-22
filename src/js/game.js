import Character from './domain.js';

export default class Game {
  start() {
    console.log('game started');
    const player = new Character();
    console.log('Player created', player);
  }
}

export class GameSavingData {
}

export function readGameSaving() {
}

export function writeGameSaving() {
}