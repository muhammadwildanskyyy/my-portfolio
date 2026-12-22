import React from "react";

import {
  Heading,
  Flex,
  Text,
  Button,
  Avatar,
  Column,
  Tag,
  Row,
  Meta,
  Schema,
} from "@once-ui-system/core";
import { home, about, person, newsletter, baseURL, routes } from "@/resources";
import { Mailchimp, TechStackArsenal } from "@/components";
import { Projects } from "@/components/work/Projects";
import { Posts } from "@/components/blog/Posts";

export default function Home() {
  return (
    <Column maxWidth="m" gap="xl" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      {/* home board */}
      <Column fillWidth paddingY="24" gap="m">
        <Column maxWidth="s">
          {/* recent project */}
          {home.featured && (
            <Flex
              fillWidth
              horizontal="start"
              paddingTop="16"
              paddingBottom="32"
              paddingLeft="12"
            >
              <Tag
                variant="announce"
                tone="brand"
                paddingX="12"
                paddingY="4"
                textVariant="label-default-s"
                arrow={false}
                href={home.featured.href}
              >
                <Row paddingY="2">{home.featured.title}</Row>
              </Tag>
            </Flex>
          )}
          {/* Tagline */}
          <Flex
            fillWidth
            horizontal="start"
            paddingBottom="16"
          >
            <Heading wrap="balance" variant="display-strong-l">
              {home.headline}
            </Heading>
          </Flex>
          {/* introduction */}
          <Flex
            fillWidth
            horizontal="start"
            paddingBottom="32"
          >
            <Text
              wrap="balance"
              onBackground="neutral-weak"
              variant="heading-default-xl"
            >
              {home.subline}
            </Text>
          </Flex>
          {/* to about me */}
          <Flex
            paddingTop="12"
            horizontal="start"
            paddingLeft="12"
          >
            <Button
              id="about"
              data-border="rounded"
              href={about.path}
              variant="secondary"
              size="m"
              weight="default"
              arrowIcon
            >
              <Flex gap="8" vertical="center" paddingRight="4">
                {about.avatar.display && (
                  <Avatar
                    marginRight="8"
                    style={{ marginLeft: "-0.75rem" }}
                    src={person.avatar}
                    size="m"
                  />
                )}
                {about.title}
              </Flex>
            </Button>
          </Flex>
        </Column>
      </Column>
      {/* show project */}
      <Flex fillWidth>
        <Projects range={[1, 2]} />
      </Flex>
      <Flex fillWidth>
        <Projects range={[6, 8]} />
      </Flex>

      {/* tech stack arsenal */}
      <TechStackArsenal />

      {routes["/blog"] && (
        <Flex fillWidth gap="24" s={{ direction: "column" }}>
          <Flex flex={1} paddingLeft="l" paddingTop="24">
            <Heading as="h2" variant="display-strong-xs" wrap="balance">
              Latest from the blog
            </Heading>
          </Flex>
          <Flex flex={3} paddingX="20">
            <Posts range={[1, 2]} columns="2" />
          </Flex>
        </Flex>
      )}
      {/* {newsletter.display && <Mailchimp newsletter={newsletter} />} */}
    </Column>
  );
}
