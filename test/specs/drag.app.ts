import { expect } from '@wdio/globals'
import screens from '../screenobjects/all.screen'

const { dragScreen } = screens

// Puzzle pieces: left/center/right columns, rows 1-3
const PIECES = ['l1', 'l2', 'l3', 'c1', 'c2', 'c3', 'r1', 'r2', 'r3']

describe('Native app: Drag and drop', () => {
    beforeEach(async () => {
        await dragScreen.open()
        // the app keeps its state between tests: start each one with a fresh puzzle
        await dragScreen.renewButton.click()
    })

    it('should remove a piece once it is dropped on its zone', async () => {
        await dragScreen.dragToDropZone('l1')

        await expect(dragScreen.dragPiece('l1')).not.toBeDisplayed()
    })

    it('should restore pieces after pressing renew', async () => {
        await dragScreen.dragToDropZone('c2')
        await expect(dragScreen.dragPiece('c2')).not.toBeDisplayed()

        await dragScreen.renewButton.click()

        await expect(dragScreen.dragPiece('c2')).toBeDisplayed()
    })

    it('should show congratulations when the puzzle is solved', async () => {
        for (const id of PIECES) {
            await dragScreen.dragToDropZone(id)
        }

        await expect(dragScreen.congratulations).toBeDisplayed()
        await expect(dragScreen.retryButton).toBeDisplayed()

        await dragScreen.retryButton.click()
        await expect(dragScreen.dragPiece('l1')).toBeDisplayed()
    })
})
