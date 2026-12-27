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
    gl_FragColor = texture2D(u_texture, v_texcoord);
}
`);

//Then of course we set up the triangle like normal
const colourShader = instance.createShader(`
attribute mediump vec4 a_position;

uniform mediump vec2 u_offset;
uniform mediump vec4 u_color;

//These are what you expect by now
void vertex() {
    gl_Position = a_position + vec4(u_offset, 0, 0);
}

void fragment() {
    gl_FragColor = u_color;
}
`);

const triangleBuffers = instance.buffersFromJSON({
	a_position: [
		0,0.5,0,1,
		0.5,-0.5,0,1,
		-0.5,-0.5,0,1
	]
});

//Turn on blending
instance.useBlending();

//Start our loop
const loop = () => {
    const now = Date.now() / 1000;

    //Move rendering over to the framebuffer
    framebuffer.use();

    //Draw our triangles
    colourShader.setBuffers(triangleBuffers);
    colourShader.setUniforms({
        u_offset: [Math.sin(now) * 0.5, 0],
        u_color: [1, 0, 0, 1]
    });
    colourShader.drawFromBuffers(3);

    //Then move back to our canvas
    instance.renderToCanvas();

    postShader.setBuffers(screenQuad);
    postShader.setUniforms({
        u_texture: framebuffer.getAttachmentTexture(0),
    })
    
    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);