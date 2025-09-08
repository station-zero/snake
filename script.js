var rows = 11;
var cols = 11;
var snake_x = 5;
var snake_y = 5;
var brick_size = 60;
var dis = "up";
var snake = []; 
var snake_len = 3;
var apple = "";
var score = 0;
var disco = 6;

document.addEventListener('keydown', function(event) {
	var key = event.key;
	
	if (key == "w")
	{
		if(dis != "down"){
			dis = "up";
		}
	}
	if (key == "s")
	{
		if(dis != "up"){
			dis = "down";
		}
	}
	if (key == "a")
	{
		if(dis != "right"){
			dis = "left";
		}
	}
	if (key == "d")
	{
		if(dis != "left"){
			dis = "right";
		}
	}
}); 

function make_map()
{
	for(var x = 0; x < rows; x++){
		for(var y = 0; y < cols; y++){
			var new_div = document.createElement("div");
			new_div.id = x + "_" + y;
			new_div.setAttribute("class","block");
			new_div.style.top = y * brick_size;
			new_div.style.left = x * brick_size;
			new_div.style.width = brick_size;
			new_div.style.height = brick_size;
			
			document.getElementById("game").appendChild(new_div);
		}
	}

	snake.push(snake_x + "_" + snake_y);
	new_apple();
	draw();
}

var timer = setInterval(engine, 300);

function new_apple()
{
	var new_x = Math.floor(Math.random()*rows);
	var new_y = Math.floor(Math.random()*cols);
	apple = new_x + "_" + new_y;
}

function engine() {
	
	var move = false;
	
	if (dis == "up")
	{
		snake_y = snake_y - 1;
		if (snake_y == -1){
			snake_y = cols - 1;
		}
		move = true;
	}

	if (dis == "down")
	{
		snake_y = snake_y + 1;
		if (snake_y == cols){
			snake_y = 0;
		}
		move = true;
	}

	if (dis == "left")
	{
		snake_x = snake_x - 1;
		if (snake_x == -1){
			snake_x = rows - 1;
		}
		move = true;
	}

	if (dis == "right")
	{
		snake_x = snake_x + 1;
		if (snake_x == rows){
			snake_x = 0;
		}
		move = true;
	}
	
	snake.forEach((item)=>{
		if (item == snake_x + "_" + snake_y)
		{
			clearInterval(timer);
			document.getElementById("dead").style.display = "block";
		}
	});
	
	if (move == true)
	{
		snake.push(snake_x + "_" + snake_y);
		snake = snake.slice((snake_len * -1));
		if (disco < 5)
		{
			disco += 1;
		}
		draw();	
	}
}

function draw(){
	var c = 0;

	snake.forEach((item)=>{
		if (item == apple)
		{
			disco = 0;
			apple = "";
			score += 1;
			snake_len += 1;
			document.getElementById("score").innerHTML = "Score: " + score;
			new_apple();
		}
	});
	
	for(var x = 0; x < rows; x++){
		for(var y = 0; y < cols; y++){
			var pos = x + "_" + y;
			
			document.getElementById(pos).style.background="#a9d750";
			
			if (x % 2 == 0 && y % 2 == 1)
			{
				document.getElementById(pos).style.background="#a2d148";
			}
			
			if (x % 2 == 1 && y % 2 == 0)
			{
				document.getElementById(pos).style.background="#a2d148";
			}
					
			if (apple == pos)
			{
				document.getElementById(pos).style.backgroundImage="url('img/apple.png')";
			}
		}
	}
	
	snake.forEach((item)=>{
		if (disco < 5){
			document.getElementById(item).style.backgroundImage="url('img/s_body_" + c + ".png')";
			c += 1;
			if (c > 8)
			{
				c = 0;
			}
		}else{
			document.getElementById(item).style.backgroundImage="url('img/s_body_" + 0 + ".png')";
		}
	});

	if (dis=="up"){
		document.getElementById(snake[snake.length-1]).style.backgroundImage="url('img/s_head.png')";
	}
	if (dis=="down"){
		document.getElementById(snake[snake.length-1]).style.backgroundImage="url('img/s_head_d.png')";
	}
	if (dis=="left"){
		document.getElementById(snake[snake.length-1]).style.backgroundImage="url('img/s_head_l.png')";
	}	
	if (dis=="right"){
		document.getElementById(snake[snake.length-1]).style.backgroundImage="url('img/s_head_r.png')";
	}	
}

function restart()
{
	score = 0;
	snake_x = 5;
	snake_y = 5;
	dis = "up";
	snake = []; 
	snake_len = 3;
	apple = "";
	disco = 6;
	document.getElementById("dead").style.display = "none";
	document.getElementById("score").innerHTML = "Score: 0"
	timer = setInterval(engine, 300);
	document.getElementById("game").innerHTML = "";
	make_map();
}
