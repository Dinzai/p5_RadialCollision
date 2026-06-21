
class Vector2
{
    constructor(x, y)
    {
        this.x = x;
        this.y = y;
    }
};
//for point to point
function CalcAngle(first, second)
{
    dx = Math.abs(first.x - second.x);
    dy = Math.abs(first.y - second.y);
    angle = Math.atan2(dy, dx);
    return angle;
}
//for cone detection
function CalcAngleWithDot(first, second)
{   
    dot = DotProduct(first, second);    
    magA = CalcMagnitude(first);
    magB = CalcMagnitude(second);
    return Math.acos(dot / (magA * magB));
}

function Distance(first, second)
{
    dx = Math.abs(first.x - second.x);
    dy = Math.abs(first.y - second.y);
    return new Vector2(dx, dy);
}

function CalcMagnitude(vec)
{
    aSqu = vec.x * vec.x;
    bSqu = vec.y * vec.y;

    c = Math.sqrt((aSqu + bSqu));
    return c;

}

function DotProduct(first, second)
{
    return (first.x * second.x) + (first.y * second.y);
}

function DotProductA(first, second)
{
    firstC = CalcMagnitude(first);
    secondC = CalcMagnitude(second);
    angle = CalcAngleWithDot(first, second);
    return firstC * secondC * Math.cos(angle);
}

function IsColliding(eOne, eTwo)
{
    let dist = Distance(eOne.position, eTwo.position);
    return CalcMagnitude(dist) < eOne.radius + eTwo.radius;
}