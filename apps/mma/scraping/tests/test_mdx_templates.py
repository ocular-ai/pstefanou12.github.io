"""Tests for the MDX page skeletons the preview and recap scrapers write."""
import os
import tempfile
import unittest
from unittest import mock

from scraping import mdx_templates

EVENT = {
    'event_name': 'UFC 999',
    'fights': [
        {'fighter1': 'Islam Makhachev', 'fighter2': 'Ian Machado Garry',
         'card_placement': 'Main Card'},
        {'fighter1': 'Kauê Fernandes', 'fighter2': 'Jalin Turner',
         'card_placement': 'Main Card'},
        {'fighter1': 'Neil Magny', 'fighter2': 'Ramiz Brahimaj',
         'card_placement': 'Prelims'},
    ],
}


class PreviewTemplateTest(unittest.TestCase):

    def test_has_a_fight_preview_per_bout_under_its_section(self):
        text = mdx_templates.preview_template(EVENT)
        self.assertIn('## Main Card Picks', text)
        self.assertIn('## Prelims Picks', text)
        self.assertLess(text.index('Kauê Fernandes vs. Jalin Turner'),
                        text.index('## Prelims Picks'))
        self.assertEqual(text.count('<FightPreview bout='), 3)
        self.assertEqual(text.count('<Reasoning>'), 3)
        self.assertIn('<FightPreview bout="Neil Magny vs. Ramiz Brahimaj">',
                      text)
        self.assertTrue(text.rstrip().endswith('<ProjectedReturns />'))

    def test_separates_blocks_with_blank_lines_for_mdx(self):
        text = mdx_templates.preview_template(EVENT)
        self.assertIn('>\n\n[Add fight context', text)
        self.assertIn('</Reasoning>\n\n</FightPreview>', text)


class RecapTemplateTest(unittest.TestCase):

    def test_has_a_fight_per_bout_and_the_betting_results(self):
        text = mdx_templates.recap_template(EVENT)
        self.assertIn('## Summary', text)
        self.assertIn('## Main Card', text)
        self.assertEqual(text.count('<Fight bout='), 3)
        self.assertTrue(text.rstrip().endswith('<BettingResults />'))


class JsxAttrTest(unittest.TestCase):

    def test_quotes_plain_values_and_escapes_the_rest(self):
        self.assertEqual(mdx_templates.jsx_attr('bout', 'A vs. B'),
                         'bout="A vs. B"')
        self.assertEqual(mdx_templates.jsx_attr('bout', 'A "The Kid" vs. B'),
                         'bout={"A \\"The Kid\\" vs. B"}')


class WritePageTest(unittest.TestCase):

    def test_writes_once_and_never_overwrites(self):
        with tempfile.TemporaryDirectory() as content:
            with mock.patch.object(mdx_templates.constants, 'CONTENT_DIR',
                                   content):
                path = mdx_templates.write_page('recap', 'ufc-999', 'first')
                self.assertEqual(path, f'{content}/recaps/ufc-999.mdx')
                self.assertIsNone(
                    mdx_templates.write_page('recap', 'ufc-999', 'second'))
                with open(path, encoding='utf-8') as f:
                    self.assertEqual(f.read(), 'first')
                self.assertTrue(os.path.exists(path))


if __name__ == '__main__':
    unittest.main()
