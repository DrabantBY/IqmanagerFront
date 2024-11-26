import Markdown from 'markdown-to-jsx';

const RentContract = (props: { markdownRent: string }) => {
  return (
    <Markdown
      options={{
        overrides: {
          table: {
            props: {
              className: 'table-auto',
            },
          },
          td: {
            props: {
              className:
                'flex items-start py-2 px-2 w-full h-full min-h-[32px] smallText first:w-[320px]',
            },
          },
          tr: {
            props: {
              className:
                'flex justify-between  gap-x-2 py-1 w-full flex-row smallText',
            },
          },
          h2: {
            props: {
              className: 'boldText my-3',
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
      {JSON.parse(props.markdownRent)}
    </Markdown>
  );
};

export default RentContract;
