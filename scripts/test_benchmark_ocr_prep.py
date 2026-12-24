import unittest
import numpy as np
from benchmark_ocr_prep import norm,metrics,prepare,levenshtein
class TestBenchmark(unittest.TestCase):
    def test_nfc_and_unicode_whitespace(self):
        self.assertEqual(norm(' a\u0301\t\n b  '),'á b')
        self.assertEqual(metrics('a\u0301\t b','á b')['char_edits'],0)
    def test_exact_denominators_and_insertion(self):
        m=metrics('a b','a b c');self.assertEqual(m['char_reference'],3);self.assertEqual(m['char_edits'],2);self.assertEqual(m['word_reference'],2);self.assertEqual(m['word_edits'],1)
    def test_empty_ocr_full_deletion(self):
        m=metrics('දත්ත OCR','');self.assertEqual(m['char_edits'],m['char_reference']);self.assertEqual(m['word_edits'],m['word_reference'])
    def test_geometry_safe_no_evidence(self):
        a=np.full((52,160),255,dtype=np.uint8);a[23:27,15:140]=0
        r={'box':[0,0,160,52],'peak_y':25}
        for variant in ['raw_line','contrast','adaptive_threshold','geometry']:
            i,g=prepare(a,r,variant);self.assertEqual(i.size,(184,76))
        self.assertEqual(prepare(a,r,'geometry')[1]['kind'],'none')
    def test_levenshtein_word_tokens(self):
        self.assertEqual(levenshtein(['x','y'],['x','z','y']),1)
if __name__=='__main__':unittest.main()
