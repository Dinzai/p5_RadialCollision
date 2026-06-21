
//Brett Rogers

//Input management system
//March 16th, 2026


class InputManager {
    //an Individual Listener can be added to the list

    constructor() {
        this.keyListeners = [];
        this.mouseListeners = [];
        this.mouseHeld = new Set();//think of this as keys, but for the mouse input
        this.mouseClicked = new Set();//only for single clicks
        this.keys = new Set();
        //each key can be added, or removed 
        // that way the list of listeners
    }

    //Keys!
    AddKeyListener(kListener) {
        this.keyListeners.push(kListener);
    }

    RemoveKeyListener(kListener) {
        let index = this.keyListeners.indexOf(kListener);
        if (index > -1) {
            this.keyListeners.splice(index, 1);
        }
    }

    KeyDown(key) {
        this.keys.add(key);
    }

    KeyUp(key) {
        this.keys.delete(key);
    }
    //mice!
    AddMouseListener(mListener) {
        this.mouseListeners.push(mListener);
    }

    RemoveMouseListener(mListener) {
        let index = this.mouseListeners.indexOf(mListener);
        if (index > -1) {
            this.mouseListeners.splice(index, 1);
        }
    }

    MouseDown(mouseButton) {
        if (!this.mouseHeld.has(mouseButton))//yo if im not held already
        {
            this.mouseClicked.add(mouseButton);//add me to the clicked set
        }
        this.mouseHeld.add(mouseButton); //other wise bro, we held anyways and willbe checking this input
    }

    MouseUp(mouseButton) {
        this.mouseHeld.delete(mouseButton);
    }

    NotifyEvent() {
        for (let kListener of this.keyListeners) {
            //yo if that thang whos in the list actually has the funtion, OnInput, do the thing
            if (kListener.OnInput) {
                kListener.OnInput(this.keys);
            }
        }

        for (let mListener of this.mouseListeners) {
            //yo if that thang whos in the list actually has the funtion, OnInput, do the thing

            if (mListener.OnPressed) {
                mListener.OnPressed(this.mouseHeld);
            }

            if (mListener.OnClick) {
                mListener.OnClick(this.mouseClicked);
            }
        }
        this.mouseClicked.clear();//clear the list of clicked always


    }
}
//Input is global!
let Input = new InputManager();

//This is all the inputs !
function keyPressed() {
    Input.KeyDown(key);

}

function keyReleased() {
    Input.KeyUp(key);
}

function mousePressed() {
    Input.MouseDown(mouseButton);

}

function mouseReleased() {
    Input.MouseUp(mouseButton);
}
