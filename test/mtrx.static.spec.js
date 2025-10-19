const { expect } = require('chai')
const Mtrx = require('mtrx')

describe('Mtrx — статичні методи/перевірки', () => {
  it('zeros/ones/eye', () => {
    const z = Mtrx.zeros(2, 3)
    expect(z.rows).to.equal(2)
    expect(z.cols).to.equal(3)
    expect(z[1][2]).to.equal(0)

    const o = Mtrx.ones(2, 2)
    expect(o[0][0]).to.equal(1)
    expect(o[1][1]).to.equal(1)

    const e = Mtrx.eye(3)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) expect(e[i][j]).to.equal(i === j ? 1 : 0)
  })

  it('diag', () => {
    const d = Mtrx.diag([5, 0, -2])
    expect(d.rows).to.equal(3)
    expect(d.cols).to.equal(3)
    expect(d[0][0]).to.equal(5)
    expect(d[1][1]).to.equal(0)
    expect(d[2][2]).to.equal(-2)
  })

  it('isMtrx / isMtrxLike / isDiag / isSameShape', () => {
    const arr = [
      [0, 1],
      [2, 3]
    ]
    const m = new Mtrx(arr)
    expect(Mtrx.isMtrx(arr)).to.equal(false)
    expect(Mtrx.isMtrx(m)).to.equal(true)
    expect(Mtrx.isMtrxLike(arr)).to.equal(true)
    expect(Mtrx.isDiag(Mtrx.eye(2))).to.equal(true)
    expect(Mtrx.isSameShape(m, arr)).to.equal(true)
  })

  it('add/mul/div (статичні)', () => {
    const I = Mtrx.eye(3)
    const A = new Mtrx([
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ])
    const sum = Mtrx.add(I, A)
    expect(sum[0][0]).to.equal(2)
    expect(sum[1][1]).to.equal(6)
    const tripleI = Mtrx.mul(I, 3)
    expect(tripleI[2][2]).to.equal(3)
    const div = Mtrx.div(A, I)
    expect(div[1][2]).to.equal(6)
  })
})
