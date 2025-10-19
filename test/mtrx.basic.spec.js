const { expect } = require('chai')
const Mtrx = require('mtrx')

describe('Mtrx — базове створення та властивості', () => {
  it('створення випадкової 1x1 без аргументів', () => {
    const m = new Mtrx()
    expect(m).to.be.instanceOf(Mtrx)
    expect(m.rows).to.equal(1)
    expect(m.cols).to.equal(1)
  })

  it('створення nxn та n x m', () => {
    const a = new Mtrx(2)
    expect(a.rows).to.equal(2)
    expect(a.cols).to.equal(2)

    const b = new Mtrx(2, 3)
    expect(b.rows).to.equal(2)
    expect(b.cols).to.equal(3)
  })

  it('ініціалізація константою', () => {
    const m = new Mtrx(3, 4, 9)
    for (let i = 0; i < m.rows; i++) {
      for (let j = 0; j < m.cols; j++) expect(m[i][j]).to.equal(9)
    }
  })

  it('створення з вектора → діагональна матриця', () => {
    const d = new Mtrx([2, 4, 6])
    expect(d.rows).to.equal(3)
    expect(d.cols).to.equal(3)
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        expect(d[i][j]).to.equal(i === j ? [2, 4, 6][i] : 0)
      }
    }
  })

  it('створення з 2D масиву', () => {
    const m = new Mtrx([
      [1, 2, 3],
      [4, 5, 6]
    ])
    expect(m.rows).to.equal(2)
    expect(m.cols).to.equal(3)
    expect(m[1][2]).to.equal(6)
  })

  it('ініціалізація функцією (i,j) => i + j', () => {
    const m = new Mtrx(2, 3, (i, j) => i + j)
    expect(m[0][0]).to.equal(0)
    expect(m[1][2]).to.equal(3)
  })

  it('get/set працюють еквівалентно індексації', () => {
    const m = new Mtrx(2, 2, 0)
    expect(m.get(1, 1)).to.equal(0)
    m.set(0, 1, 7)
    expect(m[0][1]).to.equal(7)
    expect(m.get(0, 1)).to.equal(7)
  })
})
