/**
 * src/components/ui/message.tsx
 * https://ui.shadcn.com/docs/components/base/message
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";

// COMPONENTS
import * as React from "react";


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Vertical container for a related sequence of messages.
 *
 * @param className - Additional layout classes for the group.
 * @param attrs - Remaining div attributes and children.
 *
 * @return A vertical container for related messages.
 */
// @terra-test-source styling.components.ui.message.group
function MessageGroup({
  className,
  ...attrs
}: React.ComponentProps<"div">): React.JSX.Element {
  return (
    <div
      data-slot="message-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...attrs}
    />
  );
}


/**
 * Message row; `align="end"` reverses its flex direction.
 *
 * @param className - Additional classes applied to the message row.
 * @param align - Row direction that places the message at the start or end.
 * @param attrs - Remaining div attributes and children.
 *
 * @return A message row with the requested alignment metadata.
 */
// @terra-test-source styling.components.ui.message.row
function Message({
  className,
  align = "start",
  ...attrs
}: React.ComponentProps<"div"> & {
  align?: "start" | "end";
}): React.JSX.Element {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn(
        "group/message relative flex w-full min-w-0 gap-2 data-[align=end]:flex-row-reverse",
        className,
      )}
      {...attrs}
    />
  );
}


/**
 * Flexible body container for message text and other content.
 *
 * @param className - Additional classes applied to the message body.
 * @param attrs - Remaining div attributes and children.
 *
 * @return A flexible body container for message content.
 */
// @terra-test-source styling.components.ui.message.content
function MessageContent({
  className,
  ...attrs
}: React.ComponentProps<"div">): React.JSX.Element {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "flex w-full min-w-0 flex-col gap-1.5 break-words",
        className,
      )}
      {...attrs}
    />
  );
}


/**
 * Compact, muted header line for message metadata.
 *
 * @param className - Additional classes applied to the metadata line.
 * @param attrs - Remaining div attributes and children.
 *
 * @return A compact, muted metadata line.
 */
// @terra-test-source styling.components.ui.message.header
function MessageHeader({
  className,
  ...attrs
}: React.ComponentProps<"div">): React.JSX.Element {
  return (
    <div
      data-slot="message-header"
      className={cn(
        "flex min-w-0 max-w-full items-center px-3 text-xs text-primary-11",
        className,
      )}
      {...attrs}
    />
  );
}
MessageGroup.displayName = "MessageGroup";
Message.displayName = "Message";
MessageContent.displayName = "MessageContent";
MessageHeader.displayName = "MessageHeader";
/**
 * @docsId message
 * @docsUseWhen Keep incoming and outgoing messages in a logical reading order.
 * @docsDont Avoid individually styled chat bubbles; use MessageGroup for its shared styling and behavior.
 */
export { MessageGroup, Message, MessageContent, MessageHeader };
