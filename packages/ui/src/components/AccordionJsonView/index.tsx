import * as React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import SimpleJsonView from '../SimpleJsonView';

type TProps = {
  header: string;
  textClassName?: string;
  defaultExpanded?: boolean;
  children?: React.ReactNode;
};

const AccordionJsonView: React.FC<TProps> = (props) => {
  const { children, header, textClassName, defaultExpanded = true } = props;
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultExpanded ? 'item-1' : undefined}
    >
      <AccordionItem value="item-1">
        <AccordionTrigger>{header}</AccordionTrigger>
        <AccordionContent>
          <SimpleJsonView className={textClassName}>{children}</SimpleJsonView>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default AccordionJsonView;
