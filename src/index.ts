import { IExtension, ICommand, ExtensionResult, IStore } from 'keyerext'

class Extension implements IExtension {

  constructor() {
  }
  doAction(key: string): Promise<ExtensionResult> | ExtensionResult {
    return null
  }
  async onPrepare(): Promise<Partial<ICommand>[]> {
    return []
  }
}

export default new Extension()
