/**
 * Koch Fractal Engine
 * Recursive subdivision algorithms for 2D/3D Koch Snowflake geometry.
 * @module koch-fractal-engine
 */

/**
 * Initializes the 2D Koch Snowflake's base equilateral triangle.
 * @returns {number[][]} An array of four [x, y, z] vertices forming a closed triangle.
 */
function initialize2DGeometry() {
    const vA_raw = [-0.5, -Math.sqrt(3) / 6, 0];
    const vB_raw = [0.5, -Math.sqrt(3) / 6, 0];
    const vC_raw = [0.0, Math.sqrt(3) / 3, 0];
    const vD_raw = [-0.5, -Math.sqrt(3) / 6, 0];

    const s = 1.3;
    const vA = [vA_raw[0] * s, vA_raw[1] * s, vA_raw[2] * s];
    const vB = [vB_raw[0] * s, vB_raw[1] * s, vB_raw[2] * s];
    const vC = [vC_raw[0] * s, vC_raw[1] * s, vC_raw[2] * s];
    const vD = [vD_raw[0] * s, vD_raw[1] * s, vD_raw[2] * s];

    return [vA, vB, vC, vD];
}

/**
 * Applies the 2D Koch subdivision rule (1/3 split + 60° rotation).
 * @param {number[][]} vertices - An array of [x, y, z] points.
 * @returns {number[][]} A new array with Koch subdivision applied.
 */
function koch2D(vertices) {
    const output_vertices = [];
    const newVs = vertices;

    for (let i = 0; i < newVs.length - 1; i++) {
        const a = newVs[i];
        const b = newVs[i + 1];
        const vX = b[0] - a[0];
        const vY = b[1] - a[1];

        output_vertices.push(a);

        const p1 = [a[0] + vX / 3, a[1] + vY / 3, 0];
        const p3 = [a[0] + (vX * 2) / 3, a[1] + (vY * 2) / 3, 0];

        const vX2 = vX / 3;
        const vY2 = vY / 3;

        const cos60 = 0.5;
        const sin60 = Math.sqrt(3) / 2;
        const newX = vX2 * cos60 + vY2 * sin60;
        const newY = -vX2 * sin60 + vY2 * cos60;

        const p2 = [p1[0] + newX, p1[1] + newY, 0];

        output_vertices.push(p1, p2, p3);
    }

    output_vertices.push(output_vertices[0]);
    return output_vertices;
}

/**
 * Initializes the 3D Koch Snowflake's base tetrahedral.
 * @returns {number[][][]} An array of triangular faces.
 */
function initialize3DGeometry() {
    const vA_raw = [0, 0, -1];
    const vB_raw = [0, (2 * Math.sqrt(2)) / 3, 1 / 3];
    const vC_raw = [-Math.sqrt(2 / 3), -Math.sqrt(2) / 3, 1 / 3];
    const vD_raw = [Math.sqrt(2 / 3), -Math.sqrt(2) / 3, 1 / 3];

    const s = 0.8;
    const vA = [vA_raw[0] * s, vA_raw[1] * s, vA_raw[2] * s];
    const vB = [vB_raw[0] * s, vB_raw[1] * s, vB_raw[2] * s];
    const vC = [vC_raw[0] * s, vC_raw[1] * s, vC_raw[2] * s];
    const vD = [vD_raw[0] * s, vD_raw[1] * s, vD_raw[2] * s];

    const faces = [
        [vC, vB, vA],
        [vA, vD, vC],
        [vB, vD, vA],
    ];
    return faces;
}

/**
 * Applies the 3D Koch subdivision rule (6-way face subdivision).
 * @param {number[][][]} faces - An array of triangular faces.
 * @returns {number[][][]} A new array of subdivided faces.
 */
function koch3D(faces) {
    const output_faces = [];

    for (const face of faces) {
        const subdivided = subdivideFace(face);
        for (const nFace of subdivided) {
            output_faces.push(nFace);
        }
    }

    return output_faces;
}

/**
 * Subdivides a single triangular face into six smaller faces.
 * Uses centroid, cross product, and normal extrusion for tetrahedral bump.
 * @param {number[][]} face - Array of three 3D vertices.
 * @returns {number[][][]} Array of six triangular faces.
 */
function subdivideFace(face) {
    const [a, b, c] = face;

    const mab = midpoint(a, b);
    const mbc = midpoint(b, c);
    const mca = midpoint(c, a);

    const f1 = [a, mab, mca];
    const f2 = [b, mbc, mab];
    const f3 = [c, mca, mbc];

    const n = normal3(mab, mbc, mca);
    const l = length3(subtract(mab, mbc));
    const h = Math.sqrt(2 / 3) * l;
    const centre = centroid3(mab, mbc, mca);
    const nP = add3(centre, mul3(n, h));

    const f4 = [mab, mbc, nP];
    const f5 = [mbc, mca, nP];
    const f6 = [mca, mab, nP];

    return [f1, f2, f3, f4, f5, f6];
}

//------------------------------
//  3D Vector Helper Functions
//------------------------------
function midpoint(a, b) {
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
}
function subtract(a, b) {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}
function add3(a, b) {
    return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}
function mul3(a, s) {
    return [a[0] * s, a[1] * s, a[2] * s];
}
function dot3(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cross3(a, b) {
    return [
        a[1] * b[2] - a[2] * b[1],
        a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0],
    ];
}
function length3(a) {
    return Math.sqrt(dot3(a, a));
}
function normalize3(a) {
    const len = length3(a);
    if (len < 1e-10) return [0, 0, 0];
    return [a[0] / len, a[1] / len, a[2] / len];
}
function centroid3(A, B, C) {
    return [
        (A[0] + B[0] + C[0]) / 3,
        (A[1] + B[1] + C[1]) / 3,
        (A[2] + B[2] + C[2]) / 3,
    ];
}
function normal3(A, B, C) {
    const AB = subtract(B, A);
    const AC = subtract(C, A);
    const n = cross3(AB, AC);
    return normalize3(n);
}

/**
 * Converts triangular faces into edge pairs for gl.LINES rendering.
 * @param {number[][][]} faces - Array of triangular faces.
 * @returns {number[][]} Edge pairs [A1,B1, B1,C1, C1,A1, ...].
 */
function facesToEdges(faces) {
    const output_edges = [];

    for (const face of faces) {
        const [a, b, c] = face;
        output_edges.push(a, b);
        output_edges.push(b, c);
        output_edges.push(c, a);
    }

    return output_edges;
}
