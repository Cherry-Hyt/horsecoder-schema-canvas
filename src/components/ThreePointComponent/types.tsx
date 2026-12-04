import type { Actions } from './actions';
import type { User } from '@/types/com.horsecoder.identity/sys/User';
import type { DialogueFile } from '@/types/com.horsecoder.platform.mall.dialogue/sys/DialogueFile';
import type { SchemaEntity } from '@/flows/com.horsecoder.platform.mall.dialogue/GetDialogueSchemaList/types/SchemaEntity';


export type ThreePointComponentWrapperProps =  {
  loggedinUser: User | undefined;
  conversationId: string | undefined;
  dialogueFileList: DialogueFile[];
  dialogueDataSchemaList: SchemaEntity[];
  previewUrlOfSelectedSchema: string | undefined;
  onOpenSchemaEditor: () => void;
};

export type ThreePointComponentProps = {
  actions: Actions;
  loggedinUser: User | undefined;
  conversationId: string | undefined;
  dialogueFileList: DialogueFile[];
  dialogueDataSchemaList: SchemaEntity[];
  previewUrlOfSelectedSchema: string | undefined;
  onOpenSchemaEditor: () => void;
};

