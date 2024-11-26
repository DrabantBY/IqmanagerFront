import Markdown from 'markdown-to-jsx';

const AgentContract = (props: { markdownAgent: string }) => {
  return (
    <Markdown
      options={{
        overrides: {
          h2: {
            props: {
              className: 'boldText my-3',
            },
          },
          table: {
            props: {
              className: 'w-full',
            },
          },
          td: {
            props: {
              className:
                'flex items-center py-2 px-2 w-full h-full min-h-[32px] smallText',
            },
          },
          tr: {
            props: {
              className: 'flex gap-x-2 py-1 w-full flex-row smallText',
            },
          },
          p: {
            props: {
              className: 'smallText my-2 last:mb-0 text-justify',
            },
          },
          ul: {
            props: {
              className: 'list-disc col-span-2 smallText',
            },
          },
          li: {
            props: {
              className: 'ml-8 smallText',
            },
          },
        },
      }}
    >
      {JSON.parse(props.markdownAgent)}
    </Markdown>
  );
};

export default AgentContract;
