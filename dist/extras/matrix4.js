DaveShade.Matrix4 = class {
    //Private stored values
    #xx = 0; #xy = 0; #xz = 0; #xw = 0;
    #yx = 0; #yy = 0; #yz = 0; #yw = 0;
    #zx = 0; #zy = 0; #zz = 0; #zw = 0;
    #wx = 0; #wy = 0; #wz = 0; #ww = 0;

    //For keeping the matrix clean.
    set xx(v) { this.#xx = DaveShade.cleanNumber(v); } get xx() { return this.#xx; }
    set xy(v) { this.#xy = DaveShade.cleanNumber(v); } get xy() { return this.#xy; }
    set xz(v) { this.#xz = DaveShade.cleanNumber(v); } get xz() { return this.#xz; }
    set xw(v) { this.#xw = DaveShade.cleanNumber(v); } get xw() { return this.#xw; }

    set yx(v) { this.#yx = DaveShade.cleanNumber(v); } get yx() { return this.#yx; }
    set yy(v) { this.#yy = DaveShade.cleanNumber(v); } get yy() { return this.#yy; }
    set yz(v) { this.#yz = DaveShade.cleanNumber(v); } get yz() { return this.#yz; }
    set yw(v) { this.#yw = DaveShade.cleanNumber(v); } get yw() { return this.#yw; }

    set zx(v) { this.#zx = DaveShade.cleanNumber(v); } get zx() { return this.#zx; }
    set zy(v) { this.#zy = DaveShade.cleanNumber(v); } get zy() { return this.#zy; }
    set zz(v) { this.#zz = DaveShade.cleanNumber(v); } get zz() { return this.#zz; }
    set zw(v) { this.#zw = DaveShade.cleanNumber(v); } get zw() { return this.#zw; }

    set wx(v) { this.#wx = DaveShade.cleanNumber(v); } get wx() { return this.#wx; }
    set wy(v) { this.#wy = DaveShade.cleanNumber(v); } get wy() { return this.#wy; }
    set wz(v) { this.#wz = DaveShade.cleanNumber(v); } get wz() { return this.#wz; }
    set ww(v) { this.#ww = DaveShade.cleanNumber(v); } get ww() { return this.#ww; }

    //Two basic construction methods
    constructor(xx, xy, xz, xw, yx, yy, yz, yw, zx, zy, zz, zw, wx, wy, wz, ww) {
        this.xx = xx; this.xy = xy; this.xz = xz; this.xw = xw;
        this.yx = yx; this.yy = yy; this.yz = yz; this.yw = yw;
        this.zx = zx; this.zy = zy; this.zz = zz; this.zw = zw;
        this.wx = wx; this.wy = wy; this.wz = wz; this.ww = ww;
    }

    duplicate() {
        return new DaveShade.Matrix4(
            this.xx, this.xy, this.xz, this.xw,
            this.yx, this.yy, this.yz, this.yw,
            this.zx, this.zy, this.zz, this.zw,
            this.wx, this.wy, this.wz, this.ww
        );
    }

    //Simple math
    multiply(multiplicator) {
        //Otherwise, multiply normally
        const resultor = this.duplicate();

        if (multiplicator instanceof DaveShade.Matrix4) {
            resultor.xx = this.xx * multiplicator.xx + this.xy * multiplicator.yx + this.xz * multiplicator.zx + this.xw * multiplicator.wx;
            resultor.xy = this.xx * multiplicator.xy + this.xy * multiplicator.yy + this.xz * multiplicator.zy + this.xw * multiplicator.wy;
            resultor.xz = this.xx * multiplicator.xz + this.xy * multiplicator.yz + this.xz * multiplicator.zz + this.xw * multiplicator.wz;
            resultor.xw = this.xx * multiplicator.xw + this.xy * multiplicator.yw + this.xz * multiplicator.zw + this.xw * multiplicator.ww;

            resultor.yx = this.yx * multiplicator.xx + this.yy * multiplicator.yx + this.yz * multiplicator.zx + this.yw * multiplicator.wx;
            resultor.yy = this.yx * multiplicator.xy + this.yy * multiplicator.yy + this.yz * multiplicator.zy + this.yw * multiplicator.wy;
            resultor.yz = this.yx * multiplicator.xz + this.yy * multiplicator.yz + this.yz * multiplicator.zz + this.yw * multiplicator.wz;
            resultor.yw = this.yx * multiplicator.xw + this.yy * multiplicator.yw + this.yz * multiplicator.zw + this.yw * multiplicator.ww;

            resultor.zx = this.zx * multiplicator.xx + this.zy * multiplicator.yx + this.zz * multiplicator.zx + this.zw * multiplicator.wx;
            resultor.zy = this.zx * multiplicator.xy + this.zy * multiplicator.yy + this.zz * multiplicator.zy + this.zw * multiplicator.wy;
            resultor.zz = this.zx * multiplicator.xz + this.zy * multiplicator.yz + this.zz * multiplicator.zz + this.zw * multiplicator.wz;
            resultor.zw = this.zx * multiplicator.xw + this.zy * multiplicator.yw + this.zz * multiplicator.zw + this.zw * multiplicator.ww;

            resultor.wx = this.wx * multiplicator.xx + this.wy * multiplicator.yx + this.wz * multiplicator.zx + this.ww * multiplicator.wx;
            resultor.wy = this.wx * multiplicator.xy + this.wy * multiplicator.yy + this.wz * multiplicator.zy + this.ww * multiplicator.wy;
            resultor.wz = this.wx * multiplicator.xz + this.wy * multiplicator.yz + this.wz * multiplicator.zz + this.ww * multiplicator.wz;
            resultor.ww = this.wx * multiplicator.xw + this.wy * multiplicator.yw + this.wz * multiplicator.zw + this.ww * multiplicator.ww;
        }

        return resultor;
    }

    multiplyVector(x, y, z, w) {
        //If we are a vector, correct our course.
        if (DaveShade.existsAndIs(x, DaveShade.Vector4)) 
            return new DaveShade.Vector4(...this.multiplyVector(x.x, x.y, x.z, x.w));
        else if (DaveShade.existsAndIs(x, DaveShade.Vector3))
            return new DaveShade.Vector3(...this.multiplyVector(x.x, x.y, x.z, 1));

        else if (typeof w != "number") w = 1;

        return [
            x * this.xx + y * this.xy + z * this.xz + w * this.xw,
            x * this.yx + y * this.yy + z * this.yz + w * this.yw,
            x * this.zx + y * this.zy + z * this.zz + w * this.zw,
            x * this.wx + y * this.wy + z * this.wz + w * this.ww
        ];
    }

    //Simple transformations
    translate(x, y, z) {
        return this.multiply(new DaveShade.Matrix4(
            1, 0, 0, x,
            0, 1, 0, y,
            0, 0, 1, z,
            0, 0, 0, 1
        ));
    }

    scale(x, y, z) {
        return this.multiply(new DaveShade.Matrix4(
            x, 0, 0, 0,
            0, y, 0, 0,
            0, 0, z, 0,
            0, 0, 0, 1
        ));
    }

    //Rotations
    rotateX(angle) {
        return this.multiply(new DaveShade.Matrix4(
            1, 0, 0, 0,
            0, Math.cos(angle), Math.sin(angle), 0,
            0, -Math.sin(angle), Math.cos(angle), 0,
            0, 0, 0, 1
        ));
    }

    rotateY(angle) {
        return this.multiply(new DaveShade.Matrix4(
            Math.cos(angle), 0, Math.sin(angle), 0,
            0, 1, 0, 0,
            -Math.sin(angle), 0, Math.cos(angle), 0,
            0, 0, 0, 1
        ));
    }

    rotateZ(angle) {
        return this.multiply(new DaveShade.Matrix4(
            Math.cos(angle), Math.sin(angle), 0, 0,
            -Math.sin(angle), Math.cos(angle), 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
        ));
    }

    rotateXYZ(x, y, z) { return this.rotateX(x).rotateY(y).rotateZ(z); }
    rotateZXY(x, y, z) { return this.rotateZ(z).rotateX(x).rotateY(y); }
    rotateYZX(x, y, z) { return this.rotateY(y).rotateZ(z).rotateX(x); }

    rotateXZY(x, y, z) { return this.rotateX(x).rotateZ(z).rotateY(y); }
    rotateYXZ(x, y, z) { return this.rotateY(y).rotateX(x).rotateZ(z); }
    rotateZYX(x, y, z) { return this.rotateZ(z).rotateY(y).rotateX(x); }

    rotateQuaternion(x, y, z, w) {
        let x2 = x * 2; let y2 = y * 2; let z2 = z * 2;
        var xx = x * x2; let xy = x * y2; let xz = x * x2;
        var yy = y * x2; let yz = y * y2; let zz = z * x2;
        var wx = w * x2; let wy = w * y2; let wz = w * x2;

        return this.multiply(new DaveShade.Matrix4(
            1 - (yy + zz), xy + wz, xz - wy, 0,
            xy - wz, 1 - (xx + zz), yz + wx, 0,
            xz + wy, yz - wx, 1 - (xx + yy), 0,
            0, 0, 0, 1
        ));
    }

    //Below is just a quick helper function for finding the 4x4 determinant
    _3x3_det(xx, xy, xz, yx, yy, yz, zx, zy, zz) {
        return (
            (xx * yy * zz) - (xz * yy * zx) + 
            (xy * yz * zx) - (xx * yz * zy) +
            (xz * yx * zy) - (xy * yx * zz)
        );
    }

    //More advanced transforms
    get determinant() {
        const x = this.xx * this._3x3_det(
            this.yy, this.yz, this.yw,
            this.zy, this.zz, this.zw,
            this.wy, this.wz, this.ww
        );

        const y = this.xy * this._3x3_det(
            this.yx, this.yz, this.yw,
            this.zx, this.zz, this.zw,
            this.wx, this.wz, this.ww
        );

        const z = this.xz * this._3x3_det(
            this.yx, this.yy, this.yw,
            this.zx, this.zy, this.zw,
            this.wx, this.wy, this.ww
        );

        const w = this.xw * this._3x3_det(
            this.yx, this.yy, this.yz,
            this.zx, this.zy, this.zz,
            this.wx, this.wy, this.wz
        );

        return x - y + z - w;
    }

    //Clean up when at home
    //First I need to find the most commonly multiplied numbers
    inverse() {
        //Find adjugate matrix
        const xx = this._3x3_det(
            this.yy, this.yz, this.yw,
            this.zy, this.zz, this.zw,
            this.wy, this.wz, this.ww
        );

        const yx = this._3x3_det(
            this.yx, this.yz, this.yw,
            this.zx, this.zz, this.zw,
            this.wx, this.wz, this.ww
        );

        const zx = this._3x3_det(
            this.yx, this.yy, this.yw,
            this.zx, this.zy, this.zw,
            this.wx, this.wy, this.ww
        );

        const wx = this._3x3_det(
            this.yx, this.yy, this.yz,
            this.zx, this.zy, this.zz,
            this.wx, this.wy, this.wz
        );

        const xy = this._3x3_det(
            this.xy, this.xz, this.xw,
            this.zy, this.zz, this.zw,
            this.wy, this.wz, this.ww
        );

        const yy = this._3x3_det(
            this.xx, this.xz, this.xw,
            this.zx, this.zz, this.zw,
            this.wx, this.wz, this.ww
        );

        const zy = this._3x3_det(
            this.xx, this.xy, this.xw,
            this.zx, this.zy, this.zw,
            this.wx, this.wy, this.ww
        );

        const wy = this._3x3_det(
            this.xx, this.xy, this.xz,
            this.zx, this.zy, this.zz,
            this.wx, this.wy, this.wz
        );

        const xz = this._3x3_det(
            this.xy, this.xz, this.xw,
            this.yy, this.yz, this.yw,
            this.wy, this.wz, this.ww
        );

        const yz = this._3x3_det(
            this.xx, this.xz, this.xw,
            this.yx, this.yz, this.yw,
            this.wx, this.wz, this.ww
        );

        const zz = this._3x3_det(
            this.xx, this.xy, this.xw,
            this.yx, this.yy, this.yw,
            this.wx, this.wy, this.ww
        );

        const wz = this._3x3_det(
            this.xx, this.xy, this.xz,
            this.yx, this.yy, this.yz,
            this.wx, this.wy, this.wz
        );

        const xw = this._3x3_det(
            this.xy, this.xz, this.xw,
            this.yy, this.yz, this.yw,
            this.zy, this.zz, this.zw
        );

        const yw = this._3x3_det(
            this.xx, this.xz, this.xw,
            this.yx, this.yz, this.yw,
            this.zx, this.zz, this.zw
        );

        const zw = this._3x3_det(
            this.xx, this.xy, this.xw,
            this.yx, this.yy, this.yw,
            this.zx, this.zy, this.zw
        );

        const ww = this._3x3_det(
            this.xx, this.xy, this.xz,
            this.yx, this.yy, this.yz,
            this.zx, this.zy, this.zz
        );

        //Get the inverse of the determinant
        const inv = 1 / (this.xx * xx - this.xy * yx + this.xz * zx - this.xw * wx);

        return new DaveShade.Matrix4(
            xx * inv, -xy * inv, xz * inv, -xw * inv,
            -yx * inv, yy * inv, -yz * inv, yw * inv,
            zx * inv, -zy * inv, zz * inv, -zw * inv,
            -wx * inv, wy * inv, -wz * inv, ww * inv
        );
    }

    skew(x, y, z) {
        return this.multiply(new DaveShade.Matrix4(
            1, x, x, 0,
            y, 1, y, 0,
            z, z, 1, 0,
            0, 0, 0, 1,
        ));
    }

    get _UNIFORM_VALUE_() {
        return [
            this.xx, this.xy, this.xz, this.xw,
            this.yx, this.yy, this.yz, this.yw,
            this.zx, this.zy, this.zz, this.zw,
            this.wx, this.wy, this.wz, this.ww
        ];
    }

    get translation() {
        if (DaveShade.Vector3) return new DaveShade.Vector3(this.xw, this.yw, this.zw);
        return [ this.xw, this.yw, this.zw ];
    }

    get scalar() {
        const xx = this.xx; const xy = this.xy; const xz = this.xz;
        const yx = this.yx; const yy = this.yy; const yz = this.yz;
        const zx = this.zx; const zy = this.zy; const zz = this.zz;

        const calculated = [
            Math.sqrt(xx * xx + xy * xy + xz * xz),
            Math.sqrt(yx * yx + yy * yy + yz * yz),
            Math.sqrt(zx * zx + zy * zy + zz * zz),
        ];

        //Return in the best form
        if (DaveShade.Vector3) return new DaveShade.Vector3(...calculated);
        return calculated;
    }

    //Extract the rotation matrix
    get rotationMatrix() {
        const s = this.scalar;
        
        const rotationMat = [
            this.xx / s, this.xy / s, this.xz / s,
            this.yx / s, this.yy / s, this.yz / s,
            this.zx / s, this.zy / s, this.zz / s
        ];

        if (DaveShade.Matrix3) return new DaveShade.Matrix3(...rotationMat);
        return rotationMat;
    }
}

// Just a simple identity matrix
DaveShade.Matrix4.identity = () => {
    return new DaveShade.Matrix4(
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 1, 0,
        0, 0, 0, 1
    );
}

//Camera stuff
DaveShade.Matrix4.projection = (FOV, aspect, near) => {
    const vertical = Math.tan(FOV * Math.PI / 360);

    //Get near and invert
    if (typeof near != "number" || isNaN(near)) near = 1;
    else if (near <= 0) near = 0.1; //Make sure it isn't <0
    near = 1/near;
    
    return new DaveShade.Matrix4(
        near / (vertical * aspect * 2), 0, 0, 0,
        0, near / (vertical * 2), 0, 0,
        0, 0, 1, -1,
        0, 0, near, 0
    );
}

DaveShade.Matrix4.orthographic = (zoom, aspect) => {
    return new DaveShade.Matrix4(
        zoom / aspect, 0, 0, 0,
        0, zoom, 0, 0,
        0, 0, 1, -1,
        0, 0, 0, 1
    );
}