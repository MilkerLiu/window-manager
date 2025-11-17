import { IExtension, IActionDef, ExtensionUIResult, IStore } from 'keyerext'
  
class Extension implements IExtension {

  constructor() {
  }
  doAction(key: string): Promise<ExtensionUIResult> | ExtensionUIResult {
    return null
  }
  async onPrepare(): Promise<IActionDef[]> {
    return []
  }
}

export default new Extension()
