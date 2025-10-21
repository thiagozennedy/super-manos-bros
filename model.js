

const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');

// constants (tão incompletos)
const JUMP_DURATION = 500;
const COLLISION_THRESHOLD_X = 120;
const COLLISION_THRESHOLD_Y = 80;

const jump = () => {
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, JUMP_DURATION);
};

const handleGameOver = (pipePosition, marioPosition) => {
    pipe.style.animation = 'none';
    pipe.style.left = `${pipePosition}px`;

    mario.style.animation = 'none';
    mario.style.bottom = `${marioPosition}px`;

    mario.src = './images/game-over.png';
    mario.style.width = '75px';
    mario.style.marginLeft = '50px';
};

const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;

    const marioBottom = window.getComputedStyle(mario).getPropertyValue('bottom');
    const marioPosition = Number(marioBottom.replace('px', ''));

    const isColliding = (
        pipePosition <= COLLISION_THRESHOLD_X &&
        pipePosition > 0 &&
        marioPosition < COLLISION_THRESHOLD_Y
    );

    if (isColliding) {
        handleGameOver(pipePosition, marioPosition);
        clearInterval(loop);
    }

}, 20); // Reduced from 10ms to 20ms for efficiency

document.addEventListener('keydown', jump);

