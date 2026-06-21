let e;
let player;
let lastPosition;
let o;

function setup() {
    createCanvas(800, 600);
    e = new Entity(200, 200, 50);
    player = new Player(e);
    Input.AddKeyListener(player);
    o = new Entity(400, 200, 50);


}

function draw() {
    Input.NotifyEvent();
    background(55);
    if (!IsColliding(player.e, o)) {
        lastPosition = {
            x: player.e.position.x,
            y: player.e.position.y
        };

    }
    else if (IsColliding(player.e, o)) {
        player.e.position.x = lastPosition.x;
        player.e.position.y = lastPosition.y;

    }
    player.e.Draw();
    o.Draw();
}
