const { expect } = require('chai')
const Mtrx = require('mtrx')

function approx (a, b, eps = 1e-8) {
  return Math.abs(a - b) <= eps
}

describe('Mtrx — властивості det/rank, сингулярність, обернена', () => {
  it('rows/cols/det/rank з README-прикладами', () => {
    const m = new Mtrx(2, 3, (i, j) => (i === j ? 1 : 0))
    const n = new Mtrx([
      [1, 2, 0],
      [3, 4, 4],
      [5, 6, 3]
    ])

    expect(m.rows).to.equal(2)
    expect(m.cols).to.equal(3)
    expect(isNaN(m.det)).to.equal(true) 
    expect(n.det).to.equal(10) 
    expect(m.rank).to.equal(2)

    m[0][0] = 0
    expect(m.rank).to.equal(1)
  })

  it('isSingular на виродженій матриці', () => {
    const S = new Mtrx([
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ]) 
    expect(Mtrx.isSingular(S)).to.equal(true)
  })

  it('inv() для невиродної 2x2 та перевірка A * A^{-1} ≈ I', () => {
    const A = new Mtrx([
      [4, 7],
      [2, 6]
    ])
    const AI = A.inv()
    expect(AI.rows).to.equal(2)
    expect(AI.cols).to.equal(2)

    const I = A.leftMul(AI) 
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        if (i === j) expect(approx(I[i][j], 1, 1e-7)).to.equal(true)
        else expect(approx(I[i][j], 0, 1e-7)).to.equal(true)
      }
    }
  })
})
