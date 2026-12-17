import Screen from './screen'
import TabBar from './tabbar.screen'

/**
 * Drag and drop screen: drag the puzzle pieces onto their drop zones.
 */
class DragScreen extends Screen {
    get screen () { return this.byA11y('Drag-drop-screen') }
    get renewButton () { return this.byA11y('renew') }
    get retryButton () { return this.byA11y('button-Retry') }
    get congratulations () { return this.byText('Congratulations') }

    dragPiece (id: string) { return this.byA11y(`drag-${id}`) }
    dropZone (id: string) { return this.byA11y(`drop-${id}`) }

    async open () {
        await TabBar.waitForTabBarShown()
        await TabBar.openDrag()
        await this.waitForIsShown()
    }

    async waitForIsShown (isShown = true) {
        await this.screen.waitForDisplayed({ reverse: !isShown })
    }

    /** Drag piece `id` (e.g. 'l1', 'c2', 'r3') onto its matching drop zone. */
    async dragToDropZone (id: string) {
        const piece = await this.dragPiece(id)
        const zone = await this.dropZone(id)
        await piece.waitForDisplayed()
        await piece.dragAndDrop(zone)
    }
}

export default new DragScreen()
