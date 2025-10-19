const { expect } = require('chai')
const Mtrx = require('mtrx')

describe('Mtrx — методи екземпляра', () => {
  it('add() екземпляра → новий Mtrx', () => {
    const A = new Mtrx([
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1]
    ])
    const B = new Mtrx([
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ])
    const C = A.add(B)
    expect(C).to.be.instanceOf(Mtrx)
    expect(C.get(0, 0)).to.equal(2)
    expect(C.get(2, 2)).to.equal(10)
  })

  it('leftMul/rightMul', () => {
    const I = Mtrx.eye(3)
    const B = new Mtrx([
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ])
    const L = I.leftMul(B)
    const R = I.rightMul(B)
    expect(L.get(1, 2)).to.equal(6)
    expect(R.get(1, 2)).to.equal(6)
  })

  it('T() транспонування', () => {
    const A = new Mtrx([
      [1, 2, 3],
      [4, 5, 6]
    ])
    const AT = A.T()
    expect(AT.rows).to.equal(3)
    expect(AT.cols).to.equal(2)
    expect(AT.get(2, 1)).to.equal(6)
  })

  it('mapMtrx()', () => {
    const I = Mtrx.eye(3)
    const M = I.mapMtrx((i, j, n) => i + j + n)
    expect(M.get(0, 0)).to.equal(1)
    expect(M.get(2, 2)).to.equal(5)
  })

  it('cof(i,j) мінор', () => {
    const N = new Mtrx([
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ])
    const c = N.cof(1, 1)
    expect(c.rows).to.equal(2)
    expect(c.cols).to.equal(2)
    expect(c.get(0, 0)).to.equal(1)
  })

  it('get/set/додавання та видалення рядків/стовпців', () => {
    const M = new Mtrx([
      [1, 2],
      [3, 4]
    ])

    M.changeRows(1, 0)
    expect(M.rows).to.equal(3)
    expect(M.get(2, 0)).to.equal(0)
    expect(M.get(2, 1)).to.equal(0)

    M.changeCols(1, 0)
    expect(M.cols).to.equal(3)
    expect(M.get(0, 2)).to.equal(0)
    expect(M.get(1, 2)).to.equal(0)

    M.changeRows(-1)
    expect(M.rows).to.equal(2)

    M.changeCols(-1)
    expect(M.cols).to.equal(2)
  })
})
