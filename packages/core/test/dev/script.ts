// oxlint-disable no-console
import {
	Click,
	Drag,
	Lubricator,
	lubricatorDragPreset as drag,
	lubricatorPanPreset as pan,
	lubricatorZoomPreset as zoom,
	MultitouchPanZoom,
	Pointeract,
	PreventDefault,
	WheelPanZoom,
} from '@';
import { Coordinates } from '@/types';
import type { StdEvents } from '@';

const square = document.getElementById('test-square') as HTMLElement;
const squareRect = square.getBoundingClientRect();
const bodyRect = document.body.getBoundingClientRect();
const data = {
	scale: 1,
	x: (bodyRect.width - squareRect.width) / 2,
	y: (bodyRect.height - squareRect.height) / 2,
};

function C2C(coords: Coordinates) {
	return { x: coords.x - data.x, y: coords.y - data.y };
}

function panFn(e: StdEvents['pan']) {
	data.x += e.deltaX;
	data.y += e.deltaY;
}
function zoomFn(e: StdEvents['zoom']) {
	data.scale *= e.factor;
	const canvas = C2C(e);
	data.x = e.x - canvas.x * e.factor;
	data.y = e.y - canvas.y * e.factor;
}
function trueClickFn(e: StdEvents['trueClick']) {
	console.log(e.streak);
	square.style.animation = 'none';
	// oxlint-disable-next-line no-unused-expressions : trigger a reflow to ensure the animation is reset
	square.offsetWidth;
	square.style.animation = 'amplify-and-shrink 0.4s';
}

new Pointeract({ element: document.body, lubricator: { drag, pan, zoom } }, [
	PreventDefault,
	MultitouchPanZoom,
	Drag,
	Click,
	WheelPanZoom,
	Lubricator,
])
	.start()
	.on('drag', panFn)
	.on('pan', panFn)
	.on('zoom', zoomFn)
	.on('trueClick', trueClickFn);

refresh();

function refresh() {
	square.style.transform = `translate(${data.x}px, ${data.y}px) scale(${data.scale})`;
	requestAnimationFrame(refresh);
}
