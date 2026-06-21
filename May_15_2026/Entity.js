
class Entity
{
    constructor(x, y, d)
    {
        this.position = new Vector2(x, y);
        this.diameter = d;
        this.radius = this.diameter * 0.5;
    }

    Draw()
    {
        fill(100,200,100);
        circle(this.position.x, this.position.y, this.diameter);
    }
}


class Player
{
    constructor(e)
    {
        this.e = e;
        this.speed = 0.2;
    }

    OnInput(keys)
    {
        if(keys.has("w"))
        {
            this.e.position.y -= this.speed * deltaTime;
        }
        if(keys.has("s"))
        {
            this.e.position.y += this.speed * deltaTime;
        }
        if(keys.has("a"))
        {
            this.e.position.x -= this.speed * deltaTime;
        }
        if(keys.has("d"))
        {
            this.e.position.x += this.speed * deltaTime;
        }
    }
};