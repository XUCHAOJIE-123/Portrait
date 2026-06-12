function setup() {
	createCanvas(200, 200);
	background(242, 129, 0);
}

function draw() {
noStroke()
fill(219, 181, 169)
ellipse(97,75,100,120)
fill(255,255,255)
ellipse(71,75,30,20)
ellipse(125,75,30,20)
	
//iris
angleMode(DEGREES);
	fill(0)
ellipse(120,75,15)
ellipse(66,75,15)
	
	//nose
	fill(204, 159, 145)
triangle(97,75,81,100,115,100)
	
		fill(204, 159, 145)
ellipse(97,120,40,20)
	fill(230, 48, 66)
ellipse(97,120,40,5)
	
	//eyebrow
	fill(0)
	ellipse(120,60,25,5)
	ellipse(66,60,25,5)
	
//ears
fill(219, 181, 169)
ellipse(45,71,20,30)
ellipse(149,71,20,30)
	
	//Hair
	stroke(3)
line(97,5,97,40)
line(95,5,97,40)
line(99,5,97,40)
line(101,5,97,40)
line(103,5,97,40)
line(105,5,97,40)
line(107,5,97,40)
line(93,5,97,40)
line(91,5,97,40)
line(89,5,97,40)

	//body
noStroke()
ellipse(97,200,200,130)
}
