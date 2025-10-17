export default class Game {
    constructor() {
        this.active = false;
        this.playerAllTimeScore = 0;
        this.compAllTimeScore = 0;
        this.playerSessionScore = 0;
        this.compSessionScore = 0;
    }

    getActiveStatus() {
        return this.active;
    }

    startGame() {
        this.active = true;
    }

    endGame() {
        this.active = false;
    }

    getPlayerAllTimeScore() {
        return this.playerAllTimeScore;
    }
    setPlayerAllTimeScore(value) {
        this.playerAllTimeScore = value;
    }

    getCompAllTimeScore() {
        return this.compAllTimeScore;
    }
    setCompAllTimeScore(value) {
        this.compAllTimeScore = value;
    }

    getPlayerSessionScore() {
        return this.playerSessionScore;
    }
    playerWins() {
        this.playerSessionScore += 1;
        this.playerAllTimeScore += 1;
    }

    getCompSessionScore() {
        return this.compSessionScore;
    }
    compWins() {
        this.compSessionScore += 1;
        this.compAllTimeScore += 1;
    }

    resetSessionScore() {
        this.playerSessionScore = 0;
        this.compSessionScore = 0;
    }

}