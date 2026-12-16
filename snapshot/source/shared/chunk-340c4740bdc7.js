import {
  symbol_030 as imported,
  symbol_047 as imported_2,
  b as imported_3,
} from "./anniversary-app.js";
import { symbol_004 as imported_4 } from "./posts-api.js";
import {
  symbol_015 as imported_5,
  symbol_002 as imported_6,
} from "./posts-store.js";
import "./contracts.js";
import "./werewolf.js";
const local_8268974d = "yr26_MUI-LcO0";
const local_9dce48e1 = "yr26_H6hVAf1n";
const local_4ae1eafe = {
  createPostModal: local_8268974d,
  title: local_9dce48e1,
};
export function fn_6d1592e0({
  wallOwnerId: arg,
  initialAttachment: arg_2,
  placeholder: arg_3,
  onPostCreated: arg_4,
}) {
  const { closeModal: local } = imported();
  const local_2 = imported_2((arg) => arg.profile);
  const local_3 = imported_5((arg) => arg.createPost);
  const local_4 = async (arg, arg_2, arg_3, arg_4, arg_5) => {
    if (!local_2) {
      return;
    }
    const local = arg ?? local_2.id;
    const local_2 = await local_3({
      wallOwnerId: local,
      text: arg,
      spans: arg_2,
      attachments: arg_3,
      poll: arg_4,
      notebook: arg_5,
    });
    await arg_4?.();
    local();
    return local_2;
  };
  return imported_3(imported_4, {
    frameless: true,
    onClose: local,
    className: local_4ae1eafe.createPostModal,
    children: [
      imported_3("h2", {
        className: local_4ae1eafe.title,
        children: "Создать пост",
      }),
      imported_3(imported_6, {
        onSubmit: local_4,
        initialAttachment: arg_2,
        autoFocus: true,
        placeholder: arg_3,
      }),
    ],
  });
}
