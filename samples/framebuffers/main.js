const canvas = document.getElementById("canvas");
const instance = DaveShade.createInstance(canvas);

//Since you are here for the framebuffer, we will make the framebuffer stuff first
const framebuffer = instance.createFramebuffer(480, 480, [
    //Framebuffers need attached renderbuffers, think of them like textures
    //Which come in various types, this tutorial uses RGBA which contains hex like data!
    instance.RENDERBUFFER_TYPE.TEXTURE_RGBA
]);

//The buffer is shown on a quad, so we need to make a quad
const screenQuad = instance.buffersFromJSON({
    a_position: [
        -1, -1, 0, 1,
         1, -1, 0, 1,
        -1,  1, 0, 1,
         1,  1, 0, 1,
    ],

    a_texcoord: [
        0, 0,
        1, 0,
        0, 1,
        1, 1
    ],

    //Using indicies here just for code size.
    __INDICIES__: [
        0, 1, 2,
        1, 2, 3
    ]
});

//Then of course we need a shader for wobbly-ness
const postShader = instance.createShader(`
attribute mediump vec4 a_position;
attribute mediump vec2 a_texcoord;

varying mediump vec2 v_texcoord;
uniform sampler2D u_texture;

//Pass the texture and position coordinates in like normal.
void vertex() {
    gl_Position = a_position;
    v_texcoord = a_texcoord;
}

void fragment() {
    //Offset v_texcoord by it's position and time
    mediump vec2 finalCoord = v_texcoord;

    finalCoord.x += sin(v_texcoord.y * 15.0) * 0.01;
    finalCoord.y += cos(v_texcoord.x * 15.0) * 0.01;

    gl_FragColor = texture2D(u_texture, finalCoord);
    //gl_FragColor = vec4(finalCoord, 0, 1);
}
`);

//Then of course we set up the triangle like normal
const colourShader = instance.createShader(`
attribute mediump vec4 a_position;
attribute mediump vec3 a_colour;

varying mediump vec3 v_colour;

uniform mediump vec2 u_offset;

//These are what you expect by now
void vertex() {
    gl_Position = a_position + vec4(u_offset, 0, 0);
    v_colour = a_colour;
}

void fragment() {
    //Use multiplicative blending
    gl_FragColor = vec4(v_colour, 1);
}
`);

const triangleBuffers = instance.buffersFromJSON({
	a_position: [
	     0  , 0.5,0,1,
		 0.5,-0.5,0,1,
		-0.5,-0.5,0,1
	],
    a_colour: [
        1,1,0,
        0,1,1,
        1,0,1
    ]
});

//Turn on blending
instance.useBlending();

//Start our loop
const loop = () => {
    const now = Date.now() / 1000;

    //Move rendering over to the framebuffer
    framebuffer.use();

    //Framebuffers don't clear automatically so we need to clear it
    instance.clear(instance.CLEAR_TARGET.COLOR);

    //Draw our triangle moving around in a loop
    colourShader.setBuffers(triangleBuffers);
    colourShader.setUniform("u_offset", [
        Math.sin(now * 2) * 0.5,
        Math.sin(now) * 0.5
    ]);
    colourShader.drawFromBuffers(3);

    //Then move back to our canvas
    instance.renderToCanvas();

    //And render the quad using our framebuffer and shader!
    postShader.setBuffers(screenQuad);
    postShader.setUniforms({
        u_texture: framebuffer.getAttachmentTexture(0)
    });
    
    postShader.drawFromBuffers(6);
    
    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);